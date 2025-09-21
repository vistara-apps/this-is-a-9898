import React from 'react'
import { Check, Crown, Zap, Star } from 'lucide-react'
import { useUser } from '../contexts/UserContext'

const PricingPage = ({ onNavigate }) => {
  const { user, upgradeSubscription } = useUser()

  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: '$0',
      period: 'forever',
      description: 'Perfect for getting started',
      features: [
        '3 model generations per month',
        'Basic parametric controls',
        'Standard export formats (OBJ, glTF)',
        'Community support',
        'Web embedding (with watermark)'
      ],
      limitations: [
        'Limited to 3 generations',
        'Watermarked embeds',
        'Standard support only'
      ],
      icon: Star,
      buttonText: 'Current Plan',
      popular: false
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '$15',
      period: 'per month',
      description: 'For serious creators and small teams',
      features: [
        '50 model generations per month',
        'Advanced parametric controls',
        'All export formats (OBJ, FBX, glTF, STL)',
        'Priority support',
        'Watermark-free embedding',
        'Higher resolution exports',
        'Batch processing'
      ],
      limitations: [],
      icon: Zap,
      buttonText: 'Upgrade to Pro',
      popular: true
    },
    {
      id: 'premium',
      name: 'Premium',
      price: '$30',
      period: 'per month',
      description: 'For professionals and agencies',
      features: [
        'Unlimited model generations',
        'All Pro features included',
        'API access for automation',
        'Custom export settings',
        'White-label embedding',
        'Dedicated account manager',
        'Custom material libraries',
        'Team collaboration tools'
      ],
      limitations: [],
      icon: Crown,
      buttonText: 'Upgrade to Premium',
      popular: false
    }
  ]

  const handleUpgrade = (planId) => {
    if (planId === user.subscriptionTier) return
    
    if (planId === 'free') return
    
    // Simulate payment process
    upgradeSubscription(planId)
    alert(`Successfully upgraded to ${planId} plan!`)
    onNavigate('dashboard')
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Choose Your <span className="text-accent">Creative</span> Plan
        </h1>
        <p className="text-xl text-text-secondary max-w-2xl mx-auto">
          Scale your 3D model generation with plans designed for every creator, 
          from hobbyists to professional teams.
        </p>
      </div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {plans.map((plan) => {
          const Icon = plan.icon
          const isCurrentPlan = plan.id === user.subscriptionTier
          
          return (
            <div
              key={plan.id}
              className={`relative rounded-2xl p-8 transition-all duration-300 ${
                plan.popular
                  ? 'bg-gradient-to-b from-accent/10 to-surface border-2 border-accent shadow-lg scale-105'
                  : 'bg-surface border border-primary hover:border-accent/50'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-accent text-bg px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 ${
                  plan.popular ? 'bg-accent/20' : 'bg-primary/20'
                }`}>
                  <Icon className={`w-8 h-8 ${plan.popular ? 'text-accent' : 'text-primary'}`} />
                </div>
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center mb-2">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-text-secondary ml-2">/{plan.period}</span>
                </div>
                <p className="text-text-secondary">{plan.description}</p>
              </div>

              <div className="space-y-4 mb-8">
                <h4 className="font-semibold text-lg">What's included:</h4>
                <ul className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => handleUpgrade(plan.id)}
                disabled={isCurrentPlan}
                className={`w-full py-3 px-6 rounded-lg font-semibold transition-all ${
                  isCurrentPlan
                    ? 'bg-primary/50 text-text-secondary cursor-not-allowed'
                    : plan.popular
                    ? 'btn-primary'
                    : 'btn-secondary'
                }`}
              >
                {isCurrentPlan ? 'Current Plan' : plan.buttonText}
              </button>
            </div>
          )
        })}
      </div>

      {/* Features Comparison */}
      <div className="bg-surface rounded-2xl p-8 mb-12">
        <h2 className="text-2xl font-bold text-center mb-8">Feature Comparison</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-primary">
                <th className="text-left py-4 px-6">Feature</th>
                <th className="text-center py-4 px-6">Free</th>
                <th className="text-center py-4 px-6">Pro</th>
                <th className="text-center py-4 px-6">Premium</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              <tr className="border-b border-primary/30">
                <td className="py-4 px-6">Monthly Generations</td>
                <td className="text-center py-4 px-6">3</td>
                <td className="text-center py-4 px-6">50</td>
                <td className="text-center py-4 px-6">Unlimited</td>
              </tr>
              <tr className="border-b border-primary/30">
                <td className="py-4 px-6">Export Formats</td>
                <td className="text-center py-4 px-6">OBJ, glTF</td>
                <td className="text-center py-4 px-6">All Formats</td>
                <td className="text-center py-4 px-6">All Formats</td>
              </tr>
              <tr className="border-b border-primary/30">
                <td className="py-4 px-6">Embedding</td>
                <td className="text-center py-4 px-6">With Watermark</td>
                <td className="text-center py-4 px-6">Watermark-free</td>
                <td className="text-center py-4 px-6">White-label</td>
              </tr>
              <tr className="border-b border-primary/30">
                <td className="py-4 px-6">API Access</td>
                <td className="text-center py-4 px-6">✗</td>
                <td className="text-center py-4 px-6">✗</td>
                <td className="text-center py-4 px-6">✓</td>
              </tr>
              <tr>
                <td className="py-4 px-6">Support</td>
                <td className="text-center py-4 px-6">Community</td>
                <td className="text-center py-4 px-6">Priority</td>
                <td className="text-center py-4 px-6">Dedicated</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="card">
            <h3 className="font-semibold mb-2">Can I change my plan anytime?</h3>
            <p className="text-text-secondary">
              Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, 
              and you'll be charged or credited on a pro-rated basis.
            </p>
          </div>
          
          <div className="card">
            <h3 className="font-semibold mb-2">What happens to my models if I downgrade?</h3>
            <p className="text-text-secondary">
              All your previously generated models remain accessible. However, you'll be limited to 
              the generation limits of your new plan going forward.
            </p>
          </div>
          
          <div className="card">
            <h3 className="font-semibold mb-2">Do you offer refunds?</h3>
            <p className="text-text-secondary">
              We offer a 30-day money-back guarantee for all paid plans. If you're not satisfied 
              within the first 30 days, we'll provide a full refund.
            </p>
          </div>
          
          <div className="card">
            <h3 className="font-semibold mb-2">Is there a team or enterprise plan?</h3>
            <p className="text-text-secondary">
              Yes! For teams larger than 10 users or enterprise needs, please contact our sales team 
              for custom pricing and features tailored to your organization.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="text-center mt-12 bg-gradient-to-r from-accent/10 to-primary/10 rounded-2xl p-8">
        <h2 className="text-3xl font-bold mb-4">Ready to Start Creating?</h2>
        <p className="text-text-secondary mb-6 max-w-2xl mx-auto">
          Join thousands of creators who are already using MeshCraft AI to bring their 3D visions to life.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => onNavigate('studio')}
            className="btn-primary px-8 py-3"
          >
            Start Creating Now
          </button>
          <button
            onClick={() => onNavigate('dashboard')}
            className="btn-secondary px-8 py-3"
          >
            View Dashboard
          </button>
        </div>
      </div>
    </div>
  )
}

export default PricingPage