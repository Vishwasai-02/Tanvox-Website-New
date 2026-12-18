import { useMotion } from '../../../app/providers/MotionProvider';
import './Loader.css';

export function Loader() {
  const { showPreloader, preloaderRef, curtainRef } = useMotion();

  return (
    <>
      {showPreloader && (
        <div ref={preloaderRef} className="tanvox-common-loader-preloader" aria-hidden="true">
          <div className="tanvox-common-loader-pl-top">
            <span className="tanvox-common-loader-pl-tag">People</span>
            <span className="tanvox-common-loader-pl-tag">Technology</span>
            <span className="tanvox-common-loader-pl-tag">Safer Tomorrow</span>
          </div>
          <div className="tanvox-common-loader-pl-center">
            <div className="tanvox-common-loader-pl-logo">
              <img src="/assets/tanvox-logo.png" alt="" width="914" height="387" />
            </div>
          </div>
          <div className="tanvox-common-loader-pl-bottom">
            <div className="tanvox-common-loader-pl-bar">
              <i />
            </div>
            <div className="tanvox-common-loader-pl-count">
              <span className="tanvox-common-loader-pl-num">0</span>%
            </div>
          </div>
        </div>
      )}

      <div ref={curtainRef} className="tanvox-common-loader-curtain" aria-hidden="true">
        <img src="/assets/tanvox-logo.png" alt="" width="914" height="387" />
      </div>
    </>
  );
}
