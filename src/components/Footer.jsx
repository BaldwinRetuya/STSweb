import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Science, Technology & Society</h3>
          <p>
            A comprehensive exploration of contemporary issues in science and technology, 
            examining the complex relationships between technological advancement and 
            societal impact.
          </p>
        </div>

        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/history">History</Link></li>
            <li><Link to="/analysis">Analysis</Link></li>
            <li><Link to="/impact">Impact</Link></li>
            <li><Link to="/solution">Solution</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>References</h4>
          <p className="references-note">
            This project synthesizes research from leading scholars in science and 
            technology studies, including works on AI ethics, automation economics, 
            and digital society.
          </p>
        </div>

        <div className="footer-section">
          <h4>Academic Context</h4>
          <p>
            Created as part of Contemporary Issues in Science and Technology coursework, 
            exploring historical, cultural, economic, and geographic factors in 
            technological development.
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2025 STS Project. Educational Purpose.</p>
      </div>
    </footer>
  )
}

export default Footer
