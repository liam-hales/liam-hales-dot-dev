'use client';

import { FunctionComponent, ReactElement, useEffect, useState } from 'react';
import { BaseProps } from '../../types';
import { Check, Copy } from 'lucide-react';
import Link from 'next/link';

/**
 * The `WelcomeSkill` component props
 */
type Props = BaseProps;

/**
 * Used to render the command to install the
 * `liam-hales` skill via the Skills CLI
 *
 * @param props The component props
 * @returns The `WelcomeSkill` component
 */
const WelcomeSkill: FunctionComponent<Props> = ({ className }): ReactElement<Props> => {
  const [isCopied, setIsCopied] = useState<boolean>(false);

  /**
   * Used to reset the copied state
   * after it has been shown briefly
   */
  useEffect(() => {
    if (isCopied === false) {
      return;
    }

    const timeout = setTimeout(() => setIsCopied(false), 2000);
    return () => {
      clearTimeout(timeout);
    };
  }, [isCopied]);

  /**
   * Used to copy the command
   * to the user's clipboard
   */
  const _onCopy = async (): Promise<void> => {
    await navigator.clipboard.writeText('npx skills add liamhales.dev');
    setIsCopied(true);
  };

  return (
    <div className={`${className ?? ''} flex flex-col items-center gap-y-2.5`}>
      <button
        className="h-12 flex flex-row items-center gap-x-5 bg-surface-mid border border-solid border-outline rounded-xl cursor-pointer pl-4 pr-1.5 hover-lift"
        onClick={_onCopy}
      >
        <code className="font-mono text-sm text-content-primary">
          <span className="text-content-secondary">$</span>
          {' npx skills add '}
          <span className="text-accent">liamhales.dev</span>
        </code>
        <div className="size-8.5 flex items-center justify-center shrink-0">
          {
            (isCopied === true)
              ? (
                  <Check
                    className="text-content-secondary"
                    size={16}
                  />
                )
              : (
                  <Copy
                    className="text-content-secondary"
                    size={14}
                  />
                )
          }
        </div>
      </button>
      <p className="text-content-secondary text-sm text-center italic">
        {'Installs my skill using the '}
        <Link
          className="underline underline-offset-2"
          href="https://www.skills.sh/docs/cli"
          target="_blank"
          passHref={true}
        >
          Skills CLI
        </Link>
      </p>
    </div>
  );
};

export default WelcomeSkill;
