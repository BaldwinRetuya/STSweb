function History() {
  return (
    <section id="history" className="history">
      <div className="container">
        <h2 className="section-title">Historical Development</h2>
        <p className="section-intro">
          Understanding the evolution of artificial intelligence and automation 
          helps us contextualize current challenges and opportunities.
        </p>
        
        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-marker">1950s</div>
            <div className="timeline-content">
              <h3>The Birth of AI</h3>
              <p>
                Alan Turing proposed the Turing Test, and the term "Artificial Intelligence" 
                was coined at the Dartmouth Conference in 1956. Early AI research focused on 
                problem-solving and symbolic methods.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-marker">1960s-70s</div>
            <div className="timeline-content">
              <h3>Industrial Automation</h3>
              <p>
                The introduction of programmable logic controllers (PLCs) and industrial robots 
                revolutionized manufacturing. Companies like General Motors and Ford began 
                implementing automated assembly lines, transforming production processes.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-marker">1997</div>
            <div className="timeline-content">
              <h3>Deep Blue Victory</h3>
              <p>
                IBM's Deep Blue defeated world chess champion Garry Kasparov, demonstrating 
                AI's capability to outperform humans in complex cognitive tasks. This marked 
                a turning point in public perception of AI capabilities.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-marker">2012</div>
            <div className="timeline-content">
              <h3>Deep Learning Revolution</h3>
              <p>
                The breakthrough in deep learning with AlexNet winning the ImageNet competition 
                sparked renewed interest in neural networks. This led to rapid advances in 
                computer vision, natural language processing, and speech recognition.
              </p>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-marker">2020s</div>
            <div className="timeline-content">
              <h3>AI Integration Era</h3>
              <p>
                Large language models like GPT-3, ChatGPT, and advanced automation systems 
                are now integrated into everyday applications. AI affects healthcare, education, 
                transportation, and virtually every sector of the economy, raising questions 
                about employment, privacy, and social equity.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default History
