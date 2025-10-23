import { useState } from 'react';

const Footer = () => {
  const [review, setReview] = useState('');
  const [rating, setRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Verifikimi që komentet dhe vlerësimi të jenë të plota
    if (!review.trim() || rating === 0) {
      alert('Ju lutemi jepni një koment dhe vlerësim me yje!');
      return;
    }

    // Vendos review si të dërguar
    setSubmitted(true);
    // Pastrimi i fushave pas dërgimit
    setReview('');
    setRating(0);
    // Pas 3 sekondash hiq mesazhin e suksesit
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        
        {/* Seksioni Kryesor */}
        <div className="footer-main">
          
          {/* Lokacioni */}
          <div className="footer-location">
            <h3>Vendndodhja Jonë</h3>
            <p>Blloku, Tirane, Shqipëri</p>
            <p>Parruce, Shkodër, Shqipëri</p>
            <p>Rruga e Dajti, Vlorë, Shqipëri</p>
          </div>

          {/* Kategoritë */}
          <div className="footer-categories">
            <h3>Klikoni për produkte</h3>
            <p>
              <a href="/Products" className="footer-link">Femra</a> |
              <a href="/Products" className="footer-link">Meshkuj</a>
            </p>
          </div>

          {/* Review Form */}
          <div className="footer-review">
            <h3>Shkruaj një review</h3>
            <form onSubmit={handleSubmit}>
              <textarea
                value={review}
                onChange={(e) => setReview(e.target.value)}
                rows="3"
                placeholder="Shkruaj mendimin tënd..."
                className="footer-textarea"
              />
              <div className="footer-rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    onClick={() => setRating(star)}
                    className={`footer-star ${star <= rating ? 'rated' : ''}`}
                  >
                    ★
                  </span>
                ))}
              </div>
              <button type="submit" className="footer-submit">
                Dërgo
              </button>
              {submitted && (
                <p className="footer-success">
                  Review u dërgua me sukses!
                </p>
              )}
            </form>
          </div>

        </div>

        {/* Footer i poshtëm */}
        <div className="footer-bottom">
          <p>Kontakti: info@FitWear.com</p>
          <p>&copy; 2025 FitWear. Të gjitha të drejtat e rezervuara.</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
