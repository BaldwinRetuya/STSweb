function Impact() {
  return (
    <section id="impact" className="impact">
      <div className="container">
        <h2 className="section-title">Multi-Level Impact Assessment</h2>
        <p className="section-intro">
          Understanding how AI and automation affect communities at local, national, 
          and global scales is crucial for developing appropriate responses.
        </p>

        <div className="impact-levels">
          <div className="impact-level">
            <div className="level-header local">
              <span className="level-icon">🏘️</span>
              <h3>Local Impact</h3>
            </div>
            <div className="level-content">
              <h4>Community & Individual Level</h4>
              
              <div className="impact-point">
                <strong>Employment Displacement:</strong>
                <p>
                  Local communities dependent on manufacturing or routine service jobs 
                  face immediate challenges. When factories automate or close, entire 
                  towns can experience economic devastation, loss of tax revenue, and 
                  social disruption. <sup>[22]</sup>
                </p>
              </div>

              <div className="impact-point">
                <strong>Digital Divide:</strong>
                <p>
                  Communities with limited access to technology and training are left 
                  behind. Rural areas and low-income neighborhoods often lack the 
                  infrastructure and educational resources needed to adapt to the 
                  digital economy.
                </p>
              </div>

              <div className="impact-point">
                <strong>Healthcare Access:</strong>
                <p>
                  AI-powered telemedicine and diagnostic tools can improve healthcare 
                  access in underserved areas, but only if communities have adequate 
                  internet connectivity and digital literacy.
                </p>
              </div>

              <div className="impact-point">
                <strong>Education Systems:</strong>
                <p>
                  Local schools must adapt curricula to prepare students for an 
                  AI-driven economy, requiring significant investment in teacher 
                  training and technology infrastructure.
                </p>
              </div>
            </div>
          </div>

          <div className="impact-level">
            <div className="level-header national">
              <span className="level-icon">🏛️</span>
              <h3>National Impact</h3>
            </div>
            <div className="level-content">
              <h4>Country-Wide Implications</h4>
              
              <div className="impact-point">
                <strong>Labor Market Restructuring:</strong>
                <p>
                  National employment patterns shift dramatically. While some sectors 
                  decline, others emerge. Governments must manage workforce transitions 
                  through retraining programs and social safety nets. <sup>[22]</sup>
                </p>
              </div>

              <div className="impact-point">
                <strong>Economic Competitiveness:</strong>
                <p>
                  Nations compete to develop AI capabilities and attract tech talent. 
                  Countries that fall behind in AI development risk economic stagnation 
                  and reduced global influence.
                </p>
              </div>

              <div className="impact-point">
                <strong>Regulatory Challenges:</strong>
                <p>
                  National governments struggle to create appropriate regulations that 
                  protect citizens without stifling innovation. Issues include data 
                  privacy, algorithmic accountability, and autonomous systems safety.
                </p>
              </div>

              <div className="impact-point">
                <strong>Income Inequality:</strong>
                <p>
                  Automation concentrates wealth among capital owners and highly skilled 
                  workers, potentially widening income gaps and threatening social 
                  cohesion. This may necessitate policy interventions like progressive 
                  taxation or universal basic income.
                </p>
              </div>

              <div className="impact-point">
                <strong>National Security:</strong>
                <p>
                  AI applications in defense and intelligence create new security 
                  dynamics. Nations must balance military AI development with 
                  international stability and ethical concerns.
                </p>
              </div>
            </div>
          </div>

          <div className="impact-level">
            <div className="level-header global">
              <span className="level-icon">🌍</span>
              <h3>Global Impact</h3>
            </div>
            <div className="level-content">
              <h4>Worldwide Consequences</h4>
              
              <div className="impact-point">
                <strong>International Power Dynamics:</strong>
                <p>
                  AI capabilities concentrate in a few technologically advanced nations, 
                  particularly the United States and China. This creates a new form of 
                  global inequality and influences international relations. <sup>[22]</sup>
                </p>
              </div>

              <div className="impact-point">
                <strong>Climate Change Response:</strong>
                <p>
                  AI can optimize energy systems, predict climate patterns, and accelerate 
                  green technology development. However, the energy consumption of large 
                  AI systems also contributes to carbon emissions.
                </p>
              </div>

              <div className="impact-point">
                <strong>Global Supply Chains:</strong>
                <p>
                  Automation reshapes international trade and manufacturing. Countries 
                  that previously relied on low-cost labor for manufacturing face 
                  challenges as production returns to automated facilities in developed 
                  nations.
                </p>
              </div>

              <div className="impact-point">
                <strong>Knowledge Sharing:</strong>
                <p>
                  AI-powered translation and information systems can democratize access 
                  to knowledge globally. However, the dominance of certain languages 
                  and cultural perspectives in AI training data creates new forms of 
                  cultural imperialism.
                </p>
              </div>

              <div className="impact-point">
                <strong>Existential Risks:</strong>
                <p>
                  Advanced AI systems pose potential existential risks requiring global 
                  cooperation. International frameworks for AI safety and governance 
                  are essential but difficult to achieve given competing national 
                  interests.
                </p>
              </div>

              <div className="impact-point">
                <strong>Development Gap:</strong>
                <p>
                  Developing nations risk being left further behind as AI accelerates 
                  economic growth in advanced economies. International cooperation and 
                  technology transfer are needed to prevent widening global inequality.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="citation-note">
          <p><strong>Key Citation:</strong></p>
          <p>[22] Acemoglu, D., & Restrepo, P. (2020). Robots and Jobs: Evidence from US Labor Markets. Journal of Political Economy.</p>
        </div>
      </div>
    </section>
  )
}

export default Impact
