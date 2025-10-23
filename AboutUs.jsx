import React from 'react';
const AboutUs = () => {
  return (
    <div className="about-us">
      <h1>Rreth Nesh</h1>

      <p>
        Ne jemi dyqani më i mirë për rroba palestrë! Kemi produkte të cilësisë së lartë për të ndihmuar në përmirësimin e trajnimeve tuaja. Produktet tona janë të dizajnuara për të ofruar performancë të lartë dhe një stil të rafinuar, duke ju ndihmuar të arrini rezultatet më të mira në çdo stërvitje. Që nga krijimi ynë, kemi pasur një mision të qartë: të ofrojmë produkte që janë jo vetëm të bukura, por edhe të funksionale për çdo trajnim. Ne e dimë se stili është i rëndësishëm, por gjithashtu besojmë se rrobat duhet të jenë të rehatshme dhe të mbështesin performancën tuaj gjatë stërvitjes.
      </p>
      <div className="about-us-image">
          <img src="/fotot/aboutUs2.png" alt="Ekipi i punës" className="about-us-img" />
        </div>
      <h2>Vizioni Ynë</h2>
      <div className="about-us-content">
        <div className="about-us-text">
          <p>
            Ne besojmë që çdo individ meriton të ketë rroba të rehatshme dhe funksionale për stërvitje. Prandaj, ne ofrojmë produkte që janë të dizajnuara për të ofruar mbështetje dhe komfort gjatë çdo aktiviteti fizik. Vizioni ynë është që të bëjmë stërvitjen më të lehtë, më të këndshme dhe më të efektshme për të gjithë, duke përdorur teknologji të avancuar dhe dizajne moderne. Çdo pjesë e koleksionit tonë është krijuar me kujdes për të siguruar që ndihmon trupin tuaj të qëndrojë në formë dhe të mbështesë çdo lëvizje.
          </p>
        </div>
      </div>

      <h2>Produkte Të Cilësisë Së Lartë</h2>
      <div className="about-us-content">
        <div className="about-us-image">
          <img src="/fotot/aboutUs1.png" alt="Produktet" className="about-us-img" />
        </div>
        <div className="about-us-text">
          <p>
            Çdo produkt që ofrojmë është testuar për cilësi dhe performancë, për t'u siguruar që ofrojmë vetëm më të mirën për ju. Nga materialet e përdorura deri te përpunimi dhe dizajni, ne e kujdesemi çdo detaj për të siguruar që produktet tona do t'ju shërbejnë për një kohë të gjatë dhe do t'ju ndihmojnë të arrini qëllimet tuaja në palestër. Çdo produkt ka kaluar një proces të rreptë kontrolli për të garantuar që ai është i qëndrueshëm dhe i përshtatshëm për aktivitetet intensive. Materialet tona janë të dizajnuara për të lejuar lëvizjen e lirë dhe për t'u ofruar një ndjesi freskie dhe komoditeti gjatë përdorimit.
          </p>
        </div>
      </div>
      <h2>Na Vizitoni</h2>
      <p>
        Nëse dëshironi të provoni produktet tona ose të mësoni më shumë për to, ju ftojmë të na vizitoni në dyqanin tonë online, ku mund të gjeni veshjet që do t'ju ndihmojnë të arritni qëllimet tuaja. Ne ofrojmë shërbim të shpejtë dhe të besueshëm, dhe jemi gjithmonë të gatshëm për t'ju ndihmuar në çdo hap të udhëtimit tuaj drejt një jete më të shëndetshme. Ju mund të bëni porositë tuaja 24/7 dhe ne do të sigurojmë që ato të arrijnë në kohë dhe në gjendje të shkëlqyer.
      </p>

      <a href="/products" className="btn">Shiko Produktet</a>
    </div>
  );
};

export default AboutUs;
