'use client';

import { FunctionComponent, ReactElement } from 'react';
import { FileDown } from 'lucide-react';
import { Logo, SocialLink, ThemeToggle } from './';
import { useApp } from '../hooks';
import { useMediaQuery } from 'usehooks-ts';
import { BaseProps } from '../types';

/**
 * The `Header` component props
 */
type Props = BaseProps;

/**
 * Used to render the header
 * at the top of the page
 *
 * @returns The `Header` component
 */
const Header: FunctionComponent<Props> = ({ className }): ReactElement<Props> => {
  const { environment, messages, setShowCvModal } = useApp();

  const isLargeScreen = useMediaQuery('(min-width: 640px)', {
    initializeWithValue: false,
  });

  return (
    <div className={`${className ?? ''} w-full h-20 flex flex-row items-center justify-between border border-solid border-divider px-6 rounded-2xl`}>
      <div className="flex flex-row items-center gap-x-8">
        {
          (messages.length > 0 && isLargeScreen === true) && (
            <Logo className="w-6 fill-accent" />
          )
        }
        {
          (environment === 'client') && (
            <ThemeToggle />
          )
        }
      </div>
      <div className="flex flex-row items-center gap-x-0 sm:gap-x-4">
        <div className="flex flex-row items-center gap-x-1 sm:gap-x-3">
          <SocialLink
            platform="github"
            variant={
              (isLargeScreen === true)
                ? 'full'
                : 'icon'
            }
          />
          <SocialLink
            platform="linkedin"
            variant={
              (isLargeScreen === true)
                ? 'full'
                : 'icon'
            }
          />
        </div>
        <div className="block w-px h-5 ml-3.5 sm:-ml-1 mr-6 sm:mr-2 bg-divider" />
        <button
          className="flex flex-row items-center cursor-pointer gap-x-2 bg-surface-mid border border-solid border-outline hover:bg-hover rounded-full px-3 py-1 hover-lift"
          aria-haspopup="dialog"
          onClick={() => setShowCvModal(true)}
        >
          <FileDown
            className="text-accent"
            size={16}
          />
          <span className="text-content-primary text-[15px] pt-1">
            CV
          </span>
        </button>
      </div>
    </div>
  );
};

export default Header;
