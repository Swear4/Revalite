const Video = require('../models/Video');
const VideoProgress = require('../models/VideoProgress');
const Formation = require('../models/Formation');
const mongoose = require('mongoose');
const { uploadVideo, uploadThumbnail } = require('../middleware/uploadMiddleware');
const path = require('path');
const fs = require('fs');

exports.getVideo = async (req, res) => {
  try {
    let video;
    
    if (mongoose.Types.ObjectId.isValid(req.params.id)) {
      video = await Video.findById(req.params.id);
    }
    
    if (!video) {
      video = await Video.findOne({ legacyId: req.params.id });
    }
    
    if (!video) {
      return res.status(404).json({ message: 'Video not found' });
    }
    
    // Vérifier l'accès premium
    const isPremiumUser = req.user && (
      req.user.isPremiumSilver || 
      req.user.isPremiumGold
    );
    
    // Si la vidéo est premium et que l'utilisateur n'est pas premium
    if ((video.premium || video.type !== 'free') && !isPremiumUser) {
      return res.status(200).json({ 
        ...video.toObject(),
        accessDenied: true,
        message: 'This is premium content. Please upgrade your subscription to access.',
        isPremium: true
      });
    }
    
    // Si la vidéo fait partie d'une formation, vérifier les conditions de déblocage
    if (video.formation_id && video.order > 1) {
      // Vérifier si l'utilisateur a acheté la formation ou est premium
      const hasAccess = req.user && (
        req.user.purchasedFormations.includes(video.formation_id) || 
        isPremiumUser
      );
      
      if (!hasAccess) {
        return res.status(403).json({ 
          message: 'This video is part of a formation that you need to purchase.',
          formationId: video.formation_id
        });
      }
      
      // Si la formation est séquentielle, vérifier si la vidéo précédente a été visionnée
      const formation = await Formation.findById(video.formation_id);
      
      if (formation && formation.isSequential) {
        const previousVideoProgress = await VideoProgress.findOne({
          user: req.user._id,
          formation: video.formation_id,
          video: { $ne: video._id },
          order: video.order - 1
        });
        
        // Si la vidéo précédente n'a pas été vue ou si le délai de déblocage n'est pas écoulé
        if (!previousVideoProgress || !previousVideoProgress.completed) {
          return res.status(403).json({ 
            message: 'You need to complete the previous video first.',
            previousVideoId: previousVideoProgress ? previousVideoProgress.video : null
          });
        }
        
        // Vérifier si le délai de déblocage est écoulé
        if (video.unlock_delay > 0 && previousVideoProgress.nextUnlockTime) {
          const now = new Date();
          if (now < previousVideoProgress.nextUnlockTime) {
            return res.status(403).json({ 
              message: 'This video will be unlocked soon.',
              unlockTime: previousVideoProgress.nextUnlockTime
            });
          }
        }
      }
    }
    
    // Enregistrer la progression du visionnage si la vidéo est accessible
    if (req.user) {
      let videoProgress = await VideoProgress.findOne({
        user: req.user._id,
        video: video._id
      });
      
      if (!videoProgress) {
        videoProgress = new VideoProgress({
          user: req.user._id,
          video: video._id,
          formation: video.formation_id,
          watchDate: new Date(),
          progress: 0,
          completed: false
        });
        
        await videoProgress.save();
      }
      
      // Incrémenter les vues uniquement si c'est une nouvelle session de visionnage (dernier visionnage > 1h)
      const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
      if (!videoProgress.watchDate || videoProgress.watchDate < oneHourAgo) {
        video.views += 1;
        await video.save();
        
        // Mettre à jour la date de visionnage
        videoProgress.watchDate = new Date();
        await videoProgress.save();
      }
    }
    
    res.status(200).json(video);
  } catch (error) {
    console.error('Error fetching video:', error);
    res.status(500).json({ message: error.message });
  }
};

// Nouvelle méthode pour marquer une vidéo comme terminée
exports.completeVideo = async (req, res) => {
  try {
    const videoId = req.params.id;
    const { progress } = req.body;
    
    // Trouver la vidéo
    const video = await Video.findById(videoId);
    if (!video) {
      return res.status(404).json({ message: 'Video not found' });
    }
    
    // Trouver ou créer la progression
    let videoProgress = await VideoProgress.findOne({
      user: req.user._id,
      video: videoId
    });
    
    if (!videoProgress) {
      videoProgress = new VideoProgress({
        user: req.user._id,
        video: videoId,
        formation: video.formation_id
      });
    }
    
    // Mettre à jour la progression
    videoProgress.progress = Math.max(videoProgress.progress || 0, progress || 0);
    videoProgress.completed = progress >= 95; // Considérer comme terminé si > 95%
    videoProgress.watchDate = new Date();
    
    // Si la vidéo est terminée et fait partie d'une formation, calculer la date de déblocage de la prochaine vidéo
    if (videoProgress.completed && video.formation_id && video.unlock_delay > 0) {
      const unlockDate = new Date();
      unlockDate.setHours(unlockDate.getHours() + video.unlock_delay);
      videoProgress.nextUnlockTime = unlockDate;
    }
    
    await videoProgress.save();
    
    res.status(200).json({
      message: 'Video progress updated',
      progress: videoProgress.progress,
      completed: videoProgress.completed,
      nextUnlockTime: videoProgress.nextUnlockTime
    });
  } catch (error) {
    console.error('Error updating video progress:', error);
    res.status(500).json({ message: error.message });
  }
};

exports.createVideo = async (req, res) => {
  try {
    // Vérifier si l'utilisateur est admin
    if (req.user && req.user.role !== 'admin' && req.user.role !== 'super_admin') {
      return res.status(403).json({ message: 'Access denied. Admin privileges required.' });
    }
    
    const newVideo = new Video(req.body);
    const savedVideo = await newVideo.save();
    
    // Si la vidéo fait partie d'une formation, mettre à jour le compteur de vidéos de la formation
    if (savedVideo.formation_id) {
      await Formation.findByIdAndUpdate(
        savedVideo.formation_id,
        { $inc: { videoCount: 1 } }
      );
    }
    
    res.status(201).json(savedVideo);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.updateVideo = async (req, res) => {
  try {
    // Vérifier si l'utilisateur est admin
    if (req.user && req.user.role !== 'admin' && req.user.role !== 'super_admin') {
      return res.status(403).json({ message: 'Access denied. Admin privileges required.' });
    }
    
    const updatedVideo = await Video.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!updatedVideo) {
      return res.status(404).json({ message: 'Video not found' });
    }
    
    res.status(200).json(updatedVideo);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteVideo = async (req, res) => {
  try {
    // Vérifier si l'utilisateur est admin
    if (req.user && req.user.role !== 'admin' && req.user.role !== 'super_admin') {
      return res.status(403).json({ message: 'Access denied. Admin privileges required.' });
    }
    
    const video = await Video.findById(req.params.id);
    
    if (!video) {
      return res.status(404).json({ message: 'Video not found' });
    }
    
    // Si la vidéo fait partie d'une formation, décrémenter le compteur de vidéos de la formation
    if (video.formation_id) {
      await Formation.findByIdAndUpdate(
        video.formation_id,
        { $inc: { videoCount: -1 } }
      );
    }
    
    // Supprimer également toutes les progressions liées à cette vidéo
    await VideoProgress.deleteMany({ video: video._id });
    
    await Video.findByIdAndDelete(req.params.id);
    
    res.status(200).json({ message: 'Video deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.uploadVideoFile = async (req, res) => {
  try {
    // Vérifier les droits admin
    if (req.user && req.user.role !== 'admin' && req.user.role !== 'super_admin') {
      return res.status(403).json({ message: 'Accès refusé. Privilèges administrateur requis.' });
    }

    uploadVideo.single('video')(req, res, async (err) => {
      if (err) {
        return res.status(400).json({ message: `Erreur upload: ${err.message}` });
      }

      if (!req.file) {
        return res.status(400).json({ message: 'Aucun fichier vidéo fourni' });
      }

      try {
        const {
          title,
          description,
          category,
          type,
          tags
        } = req.body;

        // Créer l'URL de la vidéo
        const videoUrl = `/api/videos/stream/${req.file.filename}`;
        
        // Générer une miniature par défaut (vous pouvez améliorer ceci)
        const defaultThumbnail = `/api/videos/thumbnail/default.jpg`;

        const videoData = {
          title,
          description,
          sourceType: 'upload',
          url: videoUrl,
          filename: req.file.filename,
          fileSize: req.file.size,
          thumbnailUrl: defaultThumbnail,
          tags: tags ? tags.split(',').map(tag => tag.trim()) : [],
          category,
          type,
          premium: type !== 'free'
        };

        const newVideo = new Video(videoData);
        const savedVideo = await newVideo.save();

        res.status(201).json({
          message: 'Vidéo uploadée avec succès!',
          video: savedVideo
        });

      } catch (error) {
        // Supprimer le fichier en cas d'erreur
        if (req.file) {
          fs.unlinkSync(req.file.path);
        }
        res.status(500).json({ message: error.message });
      }
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Méthode pour streamer les vidéos
exports.streamVideo = async (req, res) => {
  try {
    const filename = req.params.filename;
    const videoPath = path.join(__dirname, '../uploads/videos', filename);

    if (!fs.existsSync(videoPath)) {
      return res.status(404).json({ message: 'Vidéo non trouvée' });
    }

    const stat = fs.statSync(videoPath);
    const fileSize = stat.size;
    const range = req.headers.range;

    if (range) {
      // Support du streaming avec range requests
      const parts = range.replace(/bytes=/, "").split("-");
      const start = parseInt(parts[0], 10);
      const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
      const chunksize = (end - start) + 1;
      const file = fs.createReadStream(videoPath, { start, end });
      const head = {
        'Content-Range': `bytes ${start}-${end}/${fileSize}`,
        'Accept-Ranges': 'bytes',
        'Content-Length': chunksize,
        'Content-Type': 'video/mp4',
      };
      res.writeHead(206, head);
      file.pipe(res);
    } else {
      const head = {
        'Content-Length': fileSize,
        'Content-Type': 'video/mp4',
      };
      res.writeHead(200, head);
      fs.createReadStream(videoPath).pipe(res);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Nouvelles méthodes pour les formations

exports.getVideosByFormation = async (req, res) => {
  try {
    const formationId = req.params.formationId;
    
    // Vérifier si la formation existe
    const formation = await Formation.findById(formationId);
    if (!formation) {
      return res.status(404).json({ message: 'Formation not found' });
    }
    
    // Vérifier si l'utilisateur a accès à cette formation
    const isPremiumUser = req.user && (req.user.isPremium || req.user.subscriptionType !== 'free');
    const hasAccess = isPremiumUser || 
      (req.user && req.user.purchasedFormations && 
       req.user.purchasedFormations.some(id => id.toString() === formationId));
    
    if (formation.isPremium && !hasAccess) {
      return res.status(403).json({ 
        message: 'This formation requires premium access or purchase.'
      });
    }
    
    // Récupérer les vidéos de la formation
    const videos = await Video.find({ formation_id: formationId })
      .sort({ order: 1 })
      .select('-__v');
    
    // Si l'utilisateur est connecté, récupérer sa progression
    let videoProgress = [];
    if (req.user) {
      videoProgress = await VideoProgress.find({
        user: req.user._id,
        video: { $in: videos.map(v => v._id) }
      });
    }
    
    // Ajouter les informations de progression aux vidéos
    const videosWithProgress = videos.map(video => {
      const progress = videoProgress.find(p => p.video.toString() === video._id.toString());
      return {
        ...video.toObject(),
        userProgress: progress ? progress.progress : 0,
        completed: progress ? progress.completed : false,
        nextUnlockTime: progress ? progress.nextUnlockTime : null
      };
    });
    
    res.status(200).json(videosWithProgress);
  } catch (error) {
    console.error('Error fetching formation videos:', error);
    res.status(500).json({ message: error.message });
  }
};

const hasAccessToVideo = (user, video) => {
  // Vidéos gratuites : accès pour tous
  if (!video.premium && video.type === 'free') {
    return true;
  }
  
  // Vidéos de nutrition : UNIQUEMENT Premium Gold
  if (video.category === 'nutrition' && video.premium) {
    return user && user.isPremiumGold;
  }
  
  // Vidéos de manifestation : UNIQUEMENT Premium Silver
  if (video.category === 'manifestation' && video.premium) {
    return user && user.isPremiumSilver;
  }
  
  // Vidéos de formation : achat spécifique OU les deux premiums
  if (video.formation_id) {
    return user && (
      user.purchasedFormations.some(pf => 
        pf.formationId.toString() === video.formation_id.toString()
      ) ||
      user.isPremiumSilver || 
      user.isPremiumGold
    );
  }
  
  // Pour les autres vidéos premium : vérifier les deux types
  return user && (user.isPremiumSilver || user.isPremiumGold);
};

exports.getVideos = async (req, res) => {
  try {
    const category = req.query.category;
    const type = req.query.type;
    const formation_id = req.query.formation_id;
    
    let query = {};
    
    if (category) {
      query.category = category;
    }
    
    if (type) {
      query.type = type;
    }
    
    if (formation_id) {
      if (formation_id === 'null') {
        query.formation_id = null;
      } else {
        query.formation_id = formation_id;
      }
    }
    
    let videos = await Video.find(query).sort({ createdAt: -1 }).select('-__v');
    
    // Filtrer selon le type de premium de l'utilisateur
    if (req.user) {
      videos = videos.filter(video => {
        // Vidéos gratuites : toujours accessibles
        if (!video.premium && video.type === 'free') {
          return true;
        }
        
        // Vidéos nutrition premium : seulement pour Premium Gold
        if (video.category === 'nutrition' && video.premium) {
          return req.user.isPremiumGold;
        }
        
        // Vidéos manifestation premium : seulement pour Premium Silver
        if (video.category === 'manifestation' && video.premium) {
          return req.user.isPremiumSilver;
        }
        
        // Autres vidéos : accessible aux deux types
        return req.user.isPremiumSilver || req.user.isPremiumGold;
      });
    } else {
      // Utilisateur non connecté : seulement les vidéos gratuites
      videos = videos.filter(video => 
        !video.premium && (video.type === 'free' || !video.type)
      );
    }
    
    res.status(200).json(videos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};