'use client';

import { FunctionComponent, ReactElement } from 'react';
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import { MessagesSquare, X } from 'lucide-react';
import { CvFormatsMenu } from '../';
import { useApp } from '../../hooks';
import { BaseProps } from '../../types';

/**
 * The `CvModal` component props
 */
interface Props extends BaseProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
}

/**
 * Used to render the CV modal which nudges the user to view the CV in the
 * chat, with the option to download a traditional CV file instead
 *
 * @param props The component props
 * @returns The `CvModal` component
 */
const CvModal: FunctionComponent<Props> = ({ className, isOpen, onClose }): ReactElement<Props> => {
  const { status, sendMessage } = useApp();

  /**
   * Used to close the modal and send
   * the CV message to the LLM
   */
  const _onShowInChat = async (): Promise<void> => {
    onClose();
    await sendMessage('Can you show me your CV?');
  };

  return (
    <Dialog
      className="relative z-50"
      open={isOpen}
      onClose={onClose}
    >
      <DialogBackdrop
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px] transition-opacity duration-200 ease-out data-closed:opacity-0"
        transition={true}
      />
      <div className="fixed inset-0 flex flex-col items-center justify-center p-4">
        <DialogPanel
          className={`
            ${className ?? ''} relative w-full max-w-115 flex flex-col items-start gap-y-6 bg-base border border-solid border-outline rounded-2xl shadow-xl p-7
            transition duration-200 ease-out data-closed:opacity-0 data-closed:translate-y-6
          `}
          transition={true}
        >
          <button
            className="absolute top-3.5 right-3.5 size-9 flex items-center justify-center hover:bg-hover rounded-lg cursor-pointer"
            onClick={onClose}
          >
            <X
              className="text-content-secondary"
              size={18}
            />
          </button>
          <div className="flex flex-col items-start gap-y-5 pr-8">
            <DialogTitle className="text-content-primary text-[32px] leading-9">
              Skip the
              <span className="italic">{' boring '}</span>
              document.
            </DialogTitle>
            <p className="text-content-secondary">
              {`Everything on my CV is already here. Ask for it and I'll show you my experience, skills, projects etc — right here in the chat.`}
            </p>
            <p className="text-content-secondary">
              However if you would prefer a traditional document CV, you can download that too.
            </p>
          </div>
          <div className="w-full flex flex-col items-center gap-y-3">
            <button
              className={`
                w-full flex flex-row items-center justify-center gap-x-2.5 bg-accent hover:bg-accent-hover rounded-xl cursor-pointer px-4 py-3

                disabled:cursor-not-allowed
                disabled:opacity-30
              `}
              disabled={status.id === 'loading' || status.id === 'streaming'}
              onClick={_onShowInChat}
            >
              <MessagesSquare
                className="text-white"
                size={18}
              />
              <span className="text-white pt-0.5">
                Show me in the chat!
              </span>
            </button>
            <div
              className="w-full flex flex-row items-center gap-x-3"
              aria-hidden={true}
            >
              <div className="h-px flex-1 bg-divider" />
              <p className="text-content-secondary text-sm">
                or
              </p>
              <div className="h-px flex-1 bg-divider" />
            </div>
            <CvFormatsMenu className="w-full" />
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  );
};

export default CvModal;
