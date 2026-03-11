import React from 'react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-cyan-400 to-yellow-300">
      {/* Hero Section - Style harmonisé */}
      <section className="pt-20 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-green-500 via-orange-500 to-pink-500 text-white rounded-lg shadow-lg overflow-hidden mb-8">
            <div className="p-6 md:p-8 text-center">
              <div className="text-4xl md:text-6xl mb-4 animate-bounce">👋</div>
              <h1 className="text-2xl md:text-4xl font-extrabold mb-3">
                Salut, moi c'est Céline !
              </h1>
              <p className="text-base md:text-xl mb-6 max-w-3xl mx-auto">
                51 printemps au compteur et l'énergie d'une ado qui souhaite vous faire partager son quotidien 🌈
              </p>
              
              <div className="bg-white/20 rounded-3xl p-4 md:p-6 max-w-4xl mx-auto">
                <div className="space-y-4 text-base md:text-lg leading-relaxed">
                  <p>
                    autour des <strong>smoothies</strong>, <strong>thé drainant</strong>, l'<strong>aloe vera</strong> etc… et tout ces compléments alimentaires !
                  </p>
                  <p className="text-xl font-semibold">
                    Mais ce n'est pas TOUT !! Le « bien manger », et le « bien penser » est mon quotidien !!
                  </p>
                  <p className="text-lg">
                    Être en forme à l'intérieur comme à l'extérieur !! ✨
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        
        {/* Mon petit coin de paradis - Style harmonisé */}
        <section className="bg-gradient-to-br from-blue-50 to-cyan-100 rounded-3xl shadow-xl p-8 md:p-12 border border-blue-100">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-6">
                <div className="text-5xl mr-4">🏖️</div>
                <h2 className="text-4xl font-bold text-gray-900">Mon petit coin de paradis</h2>
              </div>
              <div className="space-y-4 text-gray-700">
                <p className="text-lg">
                  Je pose mes valises (enfin, mes baskets !) à <strong className="text-blue-600">Pornic</strong>, cette petite perle de Loire-Atlantique où l'air marin se mélange parfaitement à mes thés drainants.
                </p>
                <p className="text-lg">
                  Entre les balades sur la côte et mes sessions thé-méditation face à l'océan, j'ai trouvé <em>LE spot idéal</em> pour cultiver le bien-être !
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl p-6 text-center shadow-lg transform hover:scale-105 transition duration-300">
                <div className="text-4xl mb-4">🌊</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Pornic</h3>
                <p className="text-gray-600">Ma perle de Loire-Atlantique</p>
              </div>
              <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-6 text-center shadow-lg transform hover:scale-105 transition duration-300">
                <div className="text-4xl mb-4">🍃</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Thés drainants</h3>
                <p className="text-gray-600">Face à l'océan</p>
              </div>
              <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-6 text-center shadow-lg transform hover:scale-105 transition duration-300">
                <div className="text-4xl mb-4">🧘‍♀️</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Méditation</h3>
                <p className="text-gray-600">Sessions bien-être</p>
              </div>
              <div className="bg-gradient-to-br from-yellow-100 to-orange-100 rounded-2xl p-6 text-center shadow-lg transform hover:scale-105 transition duration-300">
                <div className="text-4xl mb-4">🚶‍♀️</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Balades</h3>
                <p className="text-gray-600">Sur la côte</p>
              </div>
            </div>
          </div>
        </section>

        {/* Pourquoi ce site existe - Style harmonisé */}
        <section className="bg-gradient-to-br from-pink-50 to-purple-100 rounded-3xl shadow-xl p-8 md:p-12 border border-pink-100">
          <div className="text-center mb-12">
            <div className="text-6xl mb-6">💡</div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Pourquoi ce site existe ?</h2>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-orange-100 to-red-100 rounded-2xl p-8 shadow-lg mb-8">
              <p className="text-xl leading-relaxed text-gray-700 mb-6">
                Parce que j'en avais marre de voir les mots <span className="bg-red-200 px-2 py-1 rounded font-semibold">"nutrition"</span> et <span className="bg-red-200 px-2 py-1 rounded font-semibold">"contrainte"</span> dans la même phrase !
              </p>
              <p className="text-lg text-gray-600">
                Ici, on mélange tout dans un joyeux bazar bienveillant :
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-pink-100 to-red-100 rounded-2xl p-6 shadow-lg text-center transform hover:scale-105 transition duration-300">
                <div className="text-4xl mb-4">💕</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Les mots doux</h3>
                <p className="text-gray-600">Bienveillance et douceur</p>
              </div>
              <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-6 shadow-lg text-center transform hover:scale-105 transition duration-300">
                <div className="text-4xl mb-4">🥗</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Nutrition gourmande</h3>
                <p className="text-gray-600">Délicieux ET sain</p>
              </div>
              <div className="bg-gradient-to-br from-yellow-100 to-orange-100 rounded-2xl p-6 shadow-lg text-center transform hover:scale-105 transition duration-300">
                <div className="text-4xl mb-4">😊</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Bonheur quotidien</h3>
                <p className="text-gray-600">Joie de vivre</p>
              </div>
              <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-6 shadow-lg text-center transform hover:scale-105 transition duration-300">
                <div className="text-4xl mb-4">✨</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Visualisation</h3>
                <p className="text-gray-600">Rêver d'un monde magique</p>
              </div>
              <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl p-6 shadow-lg text-center transform hover:scale-105 transition duration-300">
                <div className="text-4xl mb-4">🍽️</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Recettes healthy</h3>
                <p className="text-gray-600">Qui donnent envie</p>
              </div>
              <div className="bg-gradient-to-br from-teal-100 to-green-100 rounded-2xl p-6 shadow-lg text-center transform hover:scale-105 transition duration-300">
                <div className="text-4xl mb-4">🤝</div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">Les rencontres</h3>
                <p className="text-gray-600">Partager le bien-être</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-yellow-200 to-orange-200 rounded-2xl p-6 mt-8 border-l-4 border-orange-400">
              <p className="text-lg italic text-center text-gray-700">
                <span className="text-orange-600 font-semibold">💭 Petite parenthèse rigolote :</span> On peut rêver d'un monde où les brocolis ont le goût du chocolat !
              </p>
            </div>

            <div className="bg-gradient-to-r from-green-100 to-blue-100 rounded-2xl p-8 shadow-lg mt-8">
              <p className="text-xl text-center text-gray-700">
                Car oui, le bien-être, c'est encore mieux quand on le partage ! Entre deux respirations conscientes et un smoothie coloré, j'adore créer du lien avec toutes ces belles âmes qui, comme moi, croient qu'on peut prendre soin de soi sans se prendre la tête.
              </p>
            </div>
          </div>
        </section>

        {/* Mon parcours - Style harmonisé */}
        <section className="bg-gradient-to-br from-green-50 to-emerald-100 rounded-3xl shadow-xl p-8 md:p-12 border border-green-100">
          <div className="text-center mb-12">
            <div className="text-6xl mb-6">🚀</div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Mon parcours</h2>
            <p className="text-xl text-gray-600">(ou comment j'en suis arrivée là !)</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <div className="bg-gradient-to-br from-green-100 to-emerald-200 rounded-2xl p-8 mb-8 shadow-lg">
                <div className="flex items-center mb-6">
                  <div className="bg-green-500 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl mr-4">
                    18
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">ans d'accompagnement</h3>
                </div>
                <p className="text-lg text-gray-700 mb-6">
                  Depuis 18 ans, j'accompagne les personnes dans leur relation avec la nourriture !
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="text-green-500 text-xl mr-3 mt-1">🎯</div>
                    <span className="text-gray-700">Perdre quelques kilos sans perdre la joie de vivre</span>
                  </div>
                  <div className="flex items-start">
                    <div className="text-green-500 text-xl mr-3 mt-1">🍎</div>
                    <span className="text-gray-700">Apprendre à mieux manger (spoiler : ça peut être délicieux ET bon pour la santé !)</span>
                  </div>
                  <div className="flex items-start">
                    <div className="text-green-500 text-xl mr-3 mt-1">⚖️</div>
                    <span className="text-gray-700">Prendre / Perdre du poids quand le corps en a besoin</span>
                  </div>
                  <div className="flex items-start">
                    <div className="text-green-500 text-xl mr-3 mt-1">⚡</div>
                    <span className="text-gray-700">Optimiser sa nutrition pour se sentir au top</span>
                  </div>
                  <div className="flex items-start">
                    <div className="text-green-500 text-xl mr-3 mt-1">🏃‍♀️</div>
                    <span className="text-gray-700">Booster sa récupération sportive (parce qu'après un footing sur la côte pornicaise, le corps dit merci !)</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="bg-gradient-to-br from-purple-100 to-pink-200 rounded-2xl p-8 shadow-lg">
                <div className="flex items-center mb-6">
                  <div className="bg-purple-500 text-white rounded-full w-12 h-12 flex items-center justify-center font-bold text-xl mr-4">
                    5
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800">ans de manifestation</h3>
                </div>
                <p className="text-lg text-gray-700 mb-6">
                  Et puis il y a 5 ans, j'ai découvert un truc magique : la <strong>manifestation</strong> et la <strong>visualisation</strong> !
                </p>
                
                <div className="bg-gradient-to-r from-purple-200 to-pink-200 rounded-xl p-6 shadow-lg">
                  <h4 className="text-xl font-bold text-purple-800 mb-4 flex items-center">
                    🍷 Mes "apéros visionnaires"
                  </h4>
                  <p className="text-gray-700 mb-4">
                    Depuis, j'organise des "apéros visionnaires" sur Pornic et sa région.
                  </p>
                  <div className="bg-purple-100 rounded-lg p-4">
                    <p className="text-gray-600 italic">
                      Imaginez : un verre à la main (ou un thé drainant pour les plus sages), on se retrouve pour visualiser nos rêves les plus fous et les voir se réaliser.
                    </p>
                    <p className="text-purple-700 font-semibold mt-3">
                      Spoiler : ça marche vraiment ! ✨
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mon cocktail secret - Style harmonisé avec plus de cartes */}
        <section className="bg-gradient-to-br from-yellow-50 to-orange-100 rounded-3xl shadow-xl p-8 md:p-12 border border-yellow-100">
          <div className="text-center mb-12">
            <div className="text-6xl mb-6">🍹</div>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Mon cocktail secret</h2>
            <p className="text-xl text-gray-600">Je mélange tout ça dans un joyeux bazar bienveillant :</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl p-8 shadow-xl text-center transform hover:scale-105 transition duration-300">
              <div className="text-5xl mb-6">🧘‍♀️</div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Méditation</h3>
              <p className="text-gray-600">Des liens de méditation pour apaiser le mental</p>
            </div>
            
            <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-8 shadow-xl text-center transform hover:scale-105 transition duration-300">
              <div className="text-5xl mb-6">🌿</div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Aloe Vera</h3>
              <p className="text-gray-600">Pour choyer le corps par exemple</p>
            </div>
            
            <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-2xl p-8 shadow-xl text-center transform hover:scale-105 transition duration-300">
              <div className="text-5xl mb-6">🌈</div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Smoothies arc-en-ciel</h3>
              <p className="text-gray-600">Qui font du bien aux yeux ET au ventre</p>
            </div>
            
            <div className="bg-gradient-to-br from-teal-100 to-cyan-100 rounded-2xl p-8 shadow-xl text-center transform hover:scale-105 transition duration-300">
              <div className="text-5xl mb-6">💨</div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Respirations</h3>
              <p className="text-gray-600">Qui remettent tout en place</p>
            </div>
            
            <div className="bg-gradient-to-br from-yellow-100 to-orange-100 rounded-2xl p-8 shadow-xl text-center transform hover:scale-105 transition duration-300">
              <div className="text-5xl mb-6">😄</div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Humour & Fun</h3>
              <p className="text-gray-600">Et surtout, beaucoup d'humour et de fun !</p>
            </div>

            <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-8 shadow-xl text-center transform hover:scale-105 transition duration-300">
              <div className="text-5xl mb-6">✨</div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Visualisation</h3>
              <p className="text-gray-600">Pour manifester vos rêves les plus fous</p>
            </div>

            <div className="bg-gradient-to-br from-green-100 to-teal-100 rounded-2xl p-8 shadow-xl text-center transform hover:scale-105 transition duration-300">
              <div className="text-5xl mb-6">🍵</div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Thés drainants</h3>
              <p className="text-gray-600">Face à l'océan pour un moment magique</p>
            </div>

            <div className="bg-gradient-to-br from-orange-100 to-red-100 rounded-2xl p-8 shadow-xl text-center transform hover:scale-105 transition duration-300">
              <div className="text-5xl mb-6">🥂</div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Apéros visionnaires</h3>
              <p className="text-gray-600">Tous les vendredis pour rêver ensemble</p>
            </div>

            <div className="bg-gradient-to-br from-indigo-100 to-purple-100 rounded-2xl p-8 shadow-xl text-center transform hover:scale-105 transition duration-300">
              <div className="text-5xl mb-6">🌱</div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Super-aliments</h3>
              <p className="text-gray-600">Spiruline, graines de chia et compagnie</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-orange-200 to-yellow-200 rounded-2xl p-8 shadow-lg mt-12">
            <p className="text-2xl text-center text-gray-700 italic">
              <span className="text-orange-500 font-bold">🥕</span> Parce que la vie, c'est trop court pour se priver de rire en croquant dans une carotte !
            </p>
          </div>

          {/* Section motivationnelle */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            <div className="bg-gradient-to-br from-green-200 to-emerald-200 rounded-2xl p-8 shadow-lg">
              <div className="text-center mb-6">
                <div className="text-4xl mb-4">🌟</div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">Ma mission</h3>
              </div>
              <p className="text-gray-700 text-center">
                Vous faire retrouver le <strong>plaisir de bien manger</strong> et de <strong>bien penser</strong>, 
                sans culpabilité, sans frustration, avec plein de couleurs et de sourires !
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-200 to-pink-200 rounded-2xl p-8 shadow-lg">
              <div className="text-center mb-6">
                <div className="text-4xl mb-4">💫</div>
                <h3 className="text-xl font-bold text-gray-800 mb-4">Ma philosophie</h3>
              </div>
              <p className="text-gray-700 text-center">
                Être en forme <strong>à l'intérieur comme à l'extérieur</strong> ! 
                Parce que le bien-être, c'est encore mieux quand on le partage avec le sourire.
              </p>
            </div>
          </div>
        </section>

        {/* Appel à l'action - Style harmonisé */}
        <section className="bg-gradient-to-r from-green-500 via-blue-500 to-purple-600 rounded-3xl p-8 md:p-12 text-white shadow-xl">
          <div className="text-center">
            <div className="text-6xl mb-6">❓</div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              La question qui me brûle les lèvres...
            </h2>
            <div className="max-w-4xl mx-auto space-y-6 text-lg md:text-xl">
              <p>
                Maintenant que vous savez tout (ou presque) sur moi, j'ai une question qui me titille :
              </p>
              <div className="bg-white/20 rounded-2xl p-8">
                <p className="text-xl md:text-2xl font-semibold">
                  Et vous, qu'est-ce qui vous a amené(e) ici, sur ce petit bout d'internet bienveillant ?
                </p>
                <p className="text-lg mt-4">
                  Qu'est-ce qui vous fait vibrer dans cette quête du bien-être ? Racontez-moi votre histoire !
                </p>
              </div>
              <p className="text-xl italic">
                Parce qu'au final, nous sommes tous des chercheurs de bonheur, et j'ai hâte de connaître le vôtre ! 💫
              </p>
            </div>
            
            <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/contact" 
                className="bg-white text-purple-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-full text-lg transition duration-300 transform hover:scale-105"
              >
                💌 Me raconter votre histoire
              </Link>
              <Link 
                to="/manifestation" 
                className="bg-purple-500 hover:bg-purple-600 text-white font-bold py-4 px-8 rounded-full text-lg transition duration-300 transform hover:scale-105"
              >
                ✨ Découvrir la manifestation
              </Link>
            </div>
          </div>
        </section>

        {/* PS Pornic - Style harmonisé */}
        <section className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-3xl p-8 border-l-4 border-blue-400 shadow-lg">
          <div className="flex items-start">
            <div className="text-4xl mr-4 mt-2">🏖️</div>
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">PS :</h3>
              <p className="text-lg text-gray-700">
                Si vous passez par Pornic, n'hésitez pas à me faire coucou. On pourra partager un thé face à l'océan et rêver à voix haute ! 🌊☕
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;