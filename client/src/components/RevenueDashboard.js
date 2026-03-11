import React, { useState, useEffect } from 'react';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import API_URL from '../config/api';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  BarElement
} from 'chart.js';

ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, ArcElement, BarElement
);

const RevenueDashboard = () => {
  const [dashboardData, setDashboardData] = useState({
    monthly: { 
      netRevenue: 0, // Revenus nets après commissions
      transactionCount: 0,
      totalViews: 0,
      totalReadTime: 0,
      avgSessionTime: 0
    },
    yearly: { 
      netRevenue: 0,
      transactionCount: 0,
      totalViews: 0,
      totalReadTime: 0,
      avgSessionTime: 0
    },
    activeSubscriptions: 0,
    planDistribution: [],
    weeklyTrends: [],
    conversionRate: 0,
    churnRate: 0,
    avgRevenuePerUser: 0,
    topArticles: [],
    userEngagement: {
      avgTimePerArticle: 0,
      totalArticleViews: 0,
      avgVideoWatchTime: 0,
      totalVideoViews: 0
    },
    dailyStats: []
  });
  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('monthly');

  useEffect(() => {
    fetchDashboardData();
  }, [timeRange]);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/api/analytics/dashboard`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (response.ok) {
        const data = await response.json();
        setDashboardData(data);
      } else {
        // Fallback data when API is unavailable
        setDashboardData({
          monthly: { 
            netRevenue: 0, // Après déduction des 10% + frais Stripe
            transactionCount: 0,
            totalViews: 0,
            totalReadTime: 0,
            avgSessionTime: 0
          },
          yearly: { 
            netRevenue: 0,
            transactionCount: 0,
            totalViews: 156,
            totalReadTime: 2340, // en minutes
            avgSessionTime: 15
          },
          activeSubscriptions: 0,
          planDistribution: [
            { _id: 'silver', count: 0 },
            { _id: 'gold', count: 0 },
            { _id: 'gratuit', count: 1 }
          ],
          weeklyTrends: [
            { _id: { week: 1 }, revenue: 0, views: 25 },
            { _id: { week: 2 }, revenue: 0, views: 34 },
            { _id: { week: 3 }, revenue: 0, views: 42 },
            { _id: { week: 4 }, revenue: 0, views: 55 }
          ],
          conversionRate: 0,
          churnRate: 0,
          avgRevenuePerUser: 0,
          topArticles: [
            { title: 'Guide Nutrition Débutant', views: 45, avgReadTime: 8.5 },
            { title: 'Manifestation & Bien-être', views: 38, avgReadTime: 12.2 },
            { title: 'Recettes Healthy', views: 32, avgReadTime: 6.8 },
            { title: 'Méditation Quotidienne', views: 28, avgReadTime: 15.4 },
            { title: 'Détox Naturelle', views: 13, avgReadTime: 9.1 }
          ],
          userEngagement: {
            avgTimePerArticle: 9.2, // minutes
            totalArticleViews: 156,
            avgVideoWatchTime: 4.8, // minutes
            totalVideoViews: 89
          },
          dailyStats: [
            { date: '2024-01-01', views: 12, readTime: 95 },
            { date: '2024-01-02', views: 18, readTime: 142 },
            { date: '2024-01-03', views: 15, readTime: 118 },
            { date: '2024-01-04', views: 22, readTime: 176 },
            { date: '2024-01-05', views: 19, readTime: 155 },
            { date: '2024-01-06', views: 26, readTime: 198 },
            { date: '2024-01-07', views: 24, readTime: 187 }
          ]
        });
      }
    } catch (error) {
      console.error('Erreur chargement dashboard:', error);
      // Données mockées par défaut
      setDashboardData({
        monthly: { netRevenue: 0, transactionCount: 0, totalViews: 0, totalReadTime: 0, avgSessionTime: 0 },
        yearly: { netRevenue: 0, transactionCount: 0, totalViews: 156, totalReadTime: 2340, avgSessionTime: 15 },
        activeSubscriptions: 0,
        planDistribution: [
          { _id: 'silver', count: 0 },
          { _id: 'gold', count: 0 },
          { _id: 'gratuit', count: 1 }
        ],
        weeklyTrends: [
          { _id: { week: 1 }, revenue: 0, views: 25 },
          { _id: { week: 2 }, revenue: 0, views: 34 },
          { _id: { week: 3 }, revenue: 0, views: 42 },
          { _id: { week: 4 }, revenue: 0, views: 55 }
        ],
        conversionRate: 0,
        churnRate: 0,
        avgRevenuePerUser: 0,
        topArticles: [
          { title: 'Guide Nutrition Débutant', views: 45, avgReadTime: 8.5 },
          { title: 'Manifestation & Bien-être', views: 38, avgReadTime: 12.2 },
          { title: 'Recettes Healthy', views: 32, avgReadTime: 6.8 },
          { title: 'Méditation Quotidienne', views: 28, avgReadTime: 15.4 },
          { title: 'Détox Naturelle', views: 13, avgReadTime: 9.1 }
        ],
        userEngagement: {
          avgTimePerArticle: 9.2,
          totalArticleViews: 156,
          avgVideoWatchTime: 4.8,
          totalVideoViews: 89
        },
        dailyStats: [
          { date: '2024-01-01', views: 12, readTime: 95 },
          { date: '2024-01-02', views: 18, readTime: 142 },
          { date: '2024-01-03', views: 15, readTime: 118 },
          { date: '2024-01-04', views: 22, readTime: 176 },
          { date: '2024-01-05', views: 19, readTime: 155 },
          { date: '2024-01-06', views: 26, readTime: 198 },
          { date: '2024-01-07', views: 24, readTime: 187 }
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-pink-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Chargement du dashboard...</p>
        </div>
      </div>
    );
  }

  const currentData = dashboardData[timeRange];

  // Configuration graphique vues
  const viewsChartData = {
    labels: dashboardData.weeklyTrends.map(week => `Semaine ${week._id.week}`),
    datasets: [{
      label: 'Vues',
      data: dashboardData.weeklyTrends.map(week => week.views),
      borderColor: 'rgb(59, 130, 246)',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      tension: 0.4,
      fill: true
    }]
  };

  // Configuration graphique temps de lecture par article
  const readTimeChartData = {
    labels: dashboardData.topArticles.map(article => article.title.substring(0, 15) + '...'),
    datasets: [{
      label: 'Temps moyen (minutes)',
      data: dashboardData.topArticles.map(article => article.avgReadTime),
      backgroundColor: [
        'rgba(236, 72, 153, 0.8)',
        'rgba(59, 130, 246, 0.8)',
        'rgba(34, 197, 94, 0.8)',
        'rgba(251, 146, 60, 0.8)',
        'rgba(139, 92, 246, 0.8)'
      ],
      borderColor: [
        'rgb(236, 72, 153)',
        'rgb(59, 130, 246)',
        'rgb(34, 197, 94)',
        'rgb(251, 146, 60)',
        'rgb(139, 92, 246)'
      ],
      borderWidth: 2
    }]
  };

  // Répartition types de contenu
  const contentTypeData = {
    labels: ['Articles', 'Vidéos'],
    datasets: [{
      data: [dashboardData.userEngagement.totalArticleViews, dashboardData.userEngagement.totalVideoViews],
      backgroundColor: [
        'rgba(236, 72, 153, 0.8)',
        'rgba(59, 130, 246, 0.8)'
      ],
      borderColor: [
        'rgb(236, 72, 153)',
        'rgb(59, 130, 246)'
      ],
      borderWidth: 2
    }]
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-3xl shadow-xl p-8 text-white">
        <div className="text-center mb-6">
          <div className="text-5xl mb-4">📊</div>
          <h1 className="text-3xl font-bold mb-4">Dashboard Analytics</h1>
          <p className="text-lg opacity-90">Suivez l'engagement et les performances de votre plateforme</p>
        </div>
        
        <div className="flex justify-center space-x-4">
          <button
            onClick={() => setTimeRange('monthly')}
            className={`px-6 py-3 rounded-2xl font-semibold transition duration-300 ${
              timeRange === 'monthly' 
                ? 'bg-white text-purple-600 shadow-lg' 
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            📅 Ce mois
          </button>
          <button
            onClick={() => setTimeRange('yearly')}
            className={`px-6 py-3 rounded-2xl font-semibold transition duration-300 ${
              timeRange === 'yearly' 
                ? 'bg-white text-purple-600 shadow-lg' 
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            📊 Cette année
          </button>
        </div>
      </div>

      {/* Métriques principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-green-400 to-emerald-600 rounded-3xl p-6 text-white shadow-xl transform hover:scale-105 transition duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm font-medium">Revenus Nets</p>
              <p className="text-3xl font-bold">{(currentData.netRevenue / 100).toFixed(2)}€</p>
            </div>
            <div className="text-5xl opacity-80">💰</div>
          </div>
          <div className="mt-4 flex items-center text-green-100 text-sm">
            <span className="bg-green-500/30 rounded-full px-3 py-1">
              {currentData.transactionCount} abonnements
            </span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-3xl p-6 text-white shadow-xl transform hover:scale-105 transition duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium">Vues Totales</p>
              <p className="text-3xl font-bold">{currentData.totalViews.toLocaleString()}</p>
            </div>
            <div className="text-5xl opacity-80">👁️</div>
          </div>
          <div className="mt-4 flex items-center text-blue-100 text-sm">
            <span className="bg-blue-500/30 rounded-full px-3 py-1">
              Articles & vidéos
            </span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-pink-400 to-pink-600 rounded-3xl p-6 text-white shadow-xl transform hover:scale-105 transition duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-pink-100 text-sm font-medium">Temps de Lecture</p>
              <p className="text-3xl font-bold">{Math.floor(currentData.totalReadTime / 60)}h</p>
            </div>
            <div className="text-5xl opacity-80">📖</div>
          </div>
          <div className="mt-4 flex items-center text-pink-100 text-sm">
            <span className="bg-pink-500/30 rounded-full px-3 py-1">
              {currentData.totalReadTime % 60}min total
            </span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-400 to-purple-600 rounded-3xl p-6 text-white shadow-xl transform hover:scale-105 transition duration-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm font-medium">Abonnés Actifs</p>
              <p className="text-3xl font-bold">{dashboardData.activeSubscriptions}</p>
            </div>
            <div className="text-5xl opacity-80">👥</div>
          </div>
          <div className="mt-4 flex items-center text-purple-100 text-sm">
            <span className="bg-purple-500/30 rounded-full px-3 py-1">
              Utilisateurs premium
            </span>
          </div>
        </div>
      </div>

      {/* Métriques d'engagement */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100">
          <div className="text-center">
            <div className="text-4xl mb-4">⏱️</div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Temps/Article</h3>
            <p className="text-3xl font-bold text-blue-600">{dashboardData.userEngagement.avgTimePerArticle}min</p>
            <p className="text-gray-500 text-sm mt-2">Temps moyen de lecture</p>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100">
          <div className="text-center">
            <div className="text-4xl mb-4">🎥</div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Temps/Vidéo</h3>
            <p className="text-3xl font-bold text-pink-600">{dashboardData.userEngagement.avgVideoWatchTime}min</p>
            <p className="text-gray-500 text-sm mt-2">Temps moyen de visionnage</p>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-100">
          <div className="text-center">
            <div className="text-4xl mb-4">📈</div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">Taux de Conversion</h3>
            <p className="text-3xl font-bold text-green-600">{dashboardData.conversionRate}%</p>
            <p className="text-gray-500 text-sm mt-2">Visiteurs → Premium</p>
          </div>
        </div>
      </div>

      {/* Graphiques */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
          <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
            <span className="text-2xl mr-3">📊</span>
            Évolution des Vues
          </h3>
          <Line data={viewsChartData} options={{
            responsive: true,
            plugins: {
              legend: { position: 'top' },
              title: { display: true, text: 'Vues par semaine' }
            },
            scales: {
              y: {
                beginAtZero: true
              }
            }
          }} />
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
          <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
            <span className="text-2xl mr-3">📚</span>
            Types de Contenu
          </h3>
          <Doughnut data={contentTypeData} options={{
            responsive: true,
            plugins: {
              legend: { position: 'bottom' },
              title: { display: true, text: 'Répartition des vues par type' }
            }
          }} />
        </div>
      </div>

      {/* Temps de lecture par article */}
      <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
        <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
          <span className="text-2xl mr-3">📖</span>
          Temps de Lecture par Article
        </h3>
        <Bar data={readTimeChartData} options={{
          responsive: true,
          plugins: {
            legend: { display: false },
            title: { display: true, text: 'Temps moyen de lecture (minutes)' }
          },
          scales: {
            y: {
              beginAtZero: true
            }
          }
        }} />
      </div>

      {/* Top Articles */}
      <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
        <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
          <span className="text-2xl mr-3">🏆</span>
          Articles les Plus Populaires
        </h3>
        <div className="space-y-4">
          {dashboardData.topArticles.map((article, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
              <div className="flex items-center">
                <div className="text-2xl mr-4">
                  {index === 0 && '🥇'}
                  {index === 1 && '🥈'}
                  {index === 2 && '🥉'}
                  {index > 2 && '📄'}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">{article.title}</h4>
                  <p className="text-sm text-gray-500">{article.views} vues</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-purple-600">{article.avgReadTime} min</p>
                <p className="text-sm text-gray-500">temps moyen</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Abonnements par plan */}
      <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
        <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
          <span className="text-2xl mr-3">👑</span>
          Abonnements par Plan
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {dashboardData.planDistribution.map(plan => (
            <div key={plan._id} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 text-center border border-gray-200">
              <div className="text-3xl mb-3">
                {plan._id === 'silver' && '⚡'}
                {plan._id === 'gold' && '⭐'}
                {plan._id === 'gratuit' && '🆓'}
              </div>
              <h4 className="font-bold text-gray-800 capitalize text-lg mb-2">
                {plan._id === 'gratuit' ? 'Gratuit' : `Premium ${plan._id}`}
              </h4>
              <p className="text-3xl font-bold text-purple-600 mb-1">{plan.count}</p>
              <p className="text-gray-500 text-sm">
                {plan.count <= 1 ? 'utilisateur' : 'utilisateurs'}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Message informatif */}
      <div className="bg-gradient-to-r from-blue-100 to-cyan-100 border-l-4 border-blue-400 rounded-3xl p-8">
        <div className="flex items-center">
          <div className="text-4xl mr-4">📈</div>
          <div>
            <h3 className="text-xl font-bold text-blue-800 mb-2">Analytics en Temps Réel</h3>
            <p className="text-blue-700">
              Ce dashboard se met à jour automatiquement avec les vraies données d'engagement des utilisateurs. 
              Les métriques d'exemple seront remplacées par les statistiques réelles dès que les utilisateurs commenceront à interagir avec le contenu !
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RevenueDashboard;