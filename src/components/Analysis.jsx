function Analysis() {
  return (
    <section id="analysis" className="analysis">
      <div className="container">
        <h2 className="section-title">Comprehensive Analysis</h2>
        <p className="section-intro">
          Examining the multifaceted impacts of AI and automation across media, 
          culture, and economic dimensions.
        </p>

        <div className="analysis-grid">
          <div className="analysis-card">
            <div className="card-icon">📱</div>
            <h3>Media Influence</h3>
            <p>
              Social media algorithms and AI-driven content recommendation systems shape 
              public discourse and information consumption. These systems can create echo 
              chambers, spread misinformation rapidly, and influence political opinions. 
              <sup>[4]</sup>
            </p>
            <p>
              The persuasive power of targeted advertising and personalized content has 
              transformed how information flows through society, raising concerns about 
              manipulation and the erosion of shared reality.
            </p>
          </div>

          <div className="analysis-card">
            <div className="card-icon">🎭</div>
            <h3>Cultural Impact</h3>
            <p>
              AI and automation are reshaping cultural norms around work, creativity, and 
              human identity. The rise of AI-generated art, music, and writing challenges 
              traditional notions of authorship and creativity. <sup>[17]</sup>
            </p>
            <p>
              Different cultures respond differently to technological change. While some 
              societies embrace automation enthusiastically, others express concerns about 
              preserving traditional practices and human relationships in an increasingly 
              automated world.
            </p>
          </div>

          <div className="analysis-card">
            <div className="card-icon">💼</div>
            <h3>Economic Transformation</h3>
            <p>
              Automation threatens to displace millions of workers in manufacturing, 
              transportation, and service industries. Studies suggest that up to 40% of 
              current jobs could be automated within the next two decades. <sup>[17]</sup>
            </p>
            <p>
              However, automation also creates new opportunities and industries. The 
              challenge lies in managing the transition and ensuring that economic benefits 
              are distributed equitably rather than concentrated among technology owners.
            </p>
          </div>

          <div className="analysis-card">
            <div className="card-icon">⚖️</div>
            <h3>Ethical Considerations</h3>
            <p>
              AI systems can perpetuate and amplify existing biases in society. Facial 
              recognition systems show racial bias, hiring algorithms discriminate against 
              certain groups, and predictive policing reinforces systemic inequalities. 
              <sup>[4]</sup>
            </p>
            <p>
              Questions of accountability arise: Who is responsible when an autonomous 
              vehicle causes an accident? How do we ensure AI systems respect privacy 
              and human dignity? These ethical challenges require urgent attention.
            </p>
          </div>

          <div className="analysis-card">
            <div className="card-icon">🏛️</div>
            <h3>Political Implications</h3>
            <p>
              Governments struggle to regulate rapidly evolving AI technologies. The 
              concentration of AI capabilities in a few powerful companies and nations 
              creates geopolitical tensions and raises concerns about technological 
              sovereignty and democratic control.
            </p>
            <p>
              Political campaigns increasingly use AI for micro-targeting and persuasion, 
              while deepfakes threaten to undermine trust in media and democratic processes.
            </p>
          </div>

          <div className="analysis-card">
            <div className="card-icon">🔬</div>
            <h3>Scientific Progress</h3>
            <p>
              AI accelerates scientific discovery in fields like drug development, climate 
              modeling, and materials science. Machine learning helps researchers identify 
              patterns in vast datasets that would be impossible for humans to detect.
            </p>
            <p>
              However, the "black box" nature of some AI systems challenges traditional 
              scientific methods that emphasize interpretability and understanding of 
              causal mechanisms.
            </p>
          </div>
        </div>

        <div className="citation-note">
          <p><strong>Key Citations:</strong></p>
          <p>[4] O'Neil, C. (2016). Weapons of Math Destruction: How Big Data Increases Inequality and Threatens Democracy.</p>
          <p>[17] Brynjolfsson, E., & McAfee, A. (2014). The Second Machine Age: Work, Progress, and Prosperity in a Time of Brilliant Technologies.</p>
        </div>
      </div>
    </section>
  )
}

export default Analysis
