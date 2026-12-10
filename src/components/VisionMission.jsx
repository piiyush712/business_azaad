import { VISION_MISSION } from '../data.js';
import { Rv } from '../hooks.jsx';
import { useLang } from '../i18n.jsx';
import FlipGrid from './FlipGrid.jsx';
import { VisionScene, MissionScene } from './scenes.jsx';

export default function VisionMission() {
  const { k } = useLang();
  return (
    <section className="vm">
      <div className="wrap center">
        <Rv as="span" className="tag">{k('vm_tag', 'Why we exist')}</Rv>
        <Rv as="h2" className="h2">{k('vm_h', 'Vision and mission')}</Rv>
        <FlipGrid className="vmg" cards={VISION_MISSION} scenes={[VisionScene, MissionScene]} delays={[0, 0.12]} />
      </div>
    </section>
  );
}
