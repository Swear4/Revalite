import PremiumCheckout from './PremiumCheckout';

const PremiumPlans = ({ user }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {/* Premium Argent Mensuel */}
      <PremiumCheckout 
        plan="silver_monthly"
        planName="Premium Argent"
        price="9,99€/mois"
        description="Accès manifestation + contenu mensuel"
        user={user}
      />
      
      {/* Premium Argent Annuel */}
      <PremiumCheckout 
        plan="silver_yearly"
        planName="Premium Argent"
        price="89,99€/an"
        description="Accès manifestation + contenu mensuel"
        popular={true}
        user={user}
      />
      
      {/* Premium Gold */}
      <PremiumCheckout 
        plan="gold_lifetime"
        planName="Premium Gold"
        price="200€ (une fois)"
        description="Accès nutrition à vie"
        user={user}
      />
    </div>
  );
};

export default PremiumPlans;