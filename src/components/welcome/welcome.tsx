'use client';

import { FunctionComponent, ReactElement } from 'react';
import { WelcomePhoto, WelcomeSkill } from '../';
import { BaseProps } from '../../types';
import { useMediaQuery } from 'usehooks-ts';

/**
 * The `Welcome` component props
 */
type Props = BaseProps;

/**
 * Used to render the welcome UI which is
 * rendered when there are no messages
 *
 * @param props The component props
 * @returns The `Welcome` component
 */
const Welcome: FunctionComponent<Props> = ({ className }): ReactElement<Props> => {
  const isLargeScreen = useMediaQuery('(min-width: 640px)', {
    initializeWithValue: false,
  });

  return (
    <div className={`${className ?? ''} flex flex-col items-center gap-y-10`}>
      <WelcomePhoto />
      <div className="flex flex-col items-center gap-y-2">
        <p className="text-content-primary text-[40px] text-center leading-10 enter-up delay-400">
          <span className="font-light">Alright,</span>
          <span>{` I'm Liam`}</span>
          {
            (isLargeScreen === true)
              ? ' '
              : <br />
          }
          <span className="italic">
            {`— let's chat.`}
          </span>
        </p>
        <div className="flex flex-col items-center">
          <p className="text-content-secondary text-center enter-up delay-600">
            Senior Software Engineer from Manchester.
          </p>
          <p className="text-content-secondary text-center enter-up delay-700">
            Chat with me here, or add me to your AI agent.
          </p>
        </div>
      </div>
      <WelcomeSkill className="enter-up delay-2400 sm:delay-1600" />
    </div>
  );
};

export default Welcome;
