import { FunctionComponent, ReactElement } from 'react';
import { Logo } from '../';
import { BaseProps } from '../../types';
import Image from 'next/image';

/**
 * The `WelcomePhoto` component props
 */
type Props = BaseProps;

/**
 * Used to render the photo of Liam with a dashed
 * outline and the logo badge in the corner
 *
 * @param props The component props
 * @returns The `WelcomePhoto` component
 */
const WelcomePhoto: FunctionComponent<Props> = ({ className }): ReactElement<Props> => {
  return (
    <div className={`${className ?? ''} relative w-36 h-45 shrink-0 [--badge-size:48px] [--badge-offset:18px]`}>
      <div className="absolute -inset-3 animate-photo-reveal [animation-delay:3350ms]">
        <svg
          className="absolute top-1 left-1 size-[calc(100%-8px)] overflow-visible"
          aria-hidden={true}
        >
          <rect
            className="fill-none stroke-accent"
            width="100%"
            height="100%"
            rx={24}
            strokeWidth={2}
            strokeDasharray="6 6"
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-3 overflow-hidden rounded-2xl">
          <Image
            className="object-cover"
            src="/me.webp"
            alt="Liam Hales"
            fill={true}
            preload={true}
            unoptimized={true}
          />
        </div>
      </div>
      <div className="absolute -right-(--badge-offset) -bottom-(--badge-offset) size-(--badge-size) bg-accent border-4 border-solid border-base rounded-xl animate-badge-pop [animation-delay:3350ms]" />
      <div className="absolute inset-0 flex items-center justify-center [--logo-scale:0.375] animate-logo-to-badge [animation-delay:3000ms]">
        <Logo
          className="w-14"
          pathClassName="fill-current stroke-current [fill-opacity:0] stroke-[16] [stroke-linejoin:round] [stroke-linecap:round] [stroke-dasharray:1_1] [stroke-dashoffset:1] animate-draw-and-fill [animation-delay:200ms]"
        />
      </div>
    </div>
  );
};

export default WelcomePhoto;
