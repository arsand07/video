import { Composition } from 'remotion';
import { RiskRatingVideo } from './RiskRatingVideo';
import { AnomaliVideo } from './AnomaliVideo';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="RiskRatingOperation"
        component={RiskRatingVideo}
        durationInFrames={1710}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="AnomaliTransaksi"
        component={AnomaliVideo}
        durationInFrames={1950}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};