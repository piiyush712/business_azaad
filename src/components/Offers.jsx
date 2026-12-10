import { OFFERS } from '../data.js';
import { Rv } from '../hooks.jsx';
import { useLang } from '../i18n.jsx';
import FlipGrid from './FlipGrid.jsx';
import { BillingScene, StockScene, InsightsScene, PartyScene, SecureScene, ConnectScene } from './scenes.jsx';

export default function Offers() {
  const { k } = useLang();
  return (
    <section id="solutions">
      <div className="wrap center">
        <Rv as="span" className="tag">{k('off_tag', 'What AZAAD offers')}</Rv>
        <Rv as="h2" className="h2">{k('off_h', 'Everything for your daily work')}</Rv>
        <Rv as="p" className="lead">{k('off_p', 'Start with one part, add more later.')}</Rv>
        <FlipGrid
          className="cards3"
          cards={OFFERS}
          scenes={[BillingScene, StockScene, InsightsScene, PartyScene, SecureScene, ConnectScene]}
          delays={[0, 0.1, 0.2, 0, 0.1, 0.2]}
         
        />
      </div>
    </section>
  );
}
