'use client';

import { FunctionComponent, ReactElement, useState } from 'react';
import { MenuItem } from '@headlessui/react';
import { ChevronDown, Download, FileDown, LoaderCircle } from 'lucide-react';
import { BaseProps, CVFormat } from '../../types';
import { cvFormats } from '../../constants';
import { downloadCv } from '../../helpers';
import { Menu } from '../';

/**
 * The `CvFormatsMenu` component props
 */
type Props = BaseProps;

/**
 * Used to render a menu of the different
 * formats the CV can be downloaded in
 *
 * @param props The component props
 * @returns The `CvFormatsMenu` component
 */
const CvFormatsMenu: FunctionComponent<Props> = ({ className }): ReactElement<Props> => {
  const [isLoading, setIsLoading] = useState<boolean>(false);

  /**
   * Used to download the CV in the given format, showing
   * the loading state while the file is being built
   *
   * @param format The CV file format
   */
  const _onDownload = async (format: CVFormat): Promise<void> => {
    setIsLoading(true);

    try {
      await downloadCv(format);
    }
    finally {
      // Always reset the loading state so the
      // button can't get stuck in a disabled state
      setIsLoading(false);
    }
  };

  return (
    <Menu
      className="min-w-52 z-50 outline-none"
      anchor="top end"
      isDisabled={isLoading}
      button={(
        <button className={`${className ?? ''} flex flex-row items-center justify-center gap-x-2.5 bg-surface-mid enabled:hover:bg-hover border border-solid border-outline rounded-xl cursor-pointer disabled:cursor-wait px-4 py-3`}>
          {
            (isLoading === true)
              ? (
                  <LoaderCircle
                    className="text-content-secondary animate-spin"
                    size={18}
                  />
                )
              : (
                  <FileDown
                    className="text-content-secondary"
                    size={18}
                  />
                )
          }
          <span className="text-content-primary pt-0.5">
            {
              (isLoading === true)
                ? 'Preparing download...'
                : 'Download the boring version'
            }
          </span>
          <ChevronDown
            className="text-content-secondary"
            size={16}
          />
        </button>
      )}
    >
      <p className="text-content-secondary text-sm pl-3 pt-2">
        Formats
      </p>
      <div className="w-full flex flex-col items-center gap-y-1">
        {
          cvFormats.map((format) => {
            const { name, extension } = format;

            return (
              <MenuItem key={`cv-formats-menu-item-${extension}`}>
                <button
                  className="w-full flex flex-row items-center justify-between gap-x-3 px-3 py-2 hover:bg-hover data-focus:bg-hover rounded-lg cursor-pointer hover-lift"
                  onClick={() => _onDownload(extension)}
                >
                  <span className="flex flex-row items-center gap-x-3">
                    <Download
                      className="shrink-0 text-content-secondary"
                      size={16}
                    />
                    <span className="text-content-primary text-sm pt-0.5">
                      {name}
                    </span>
                  </span>
                  <code className="text-accent text-[11px] bg-surface-mid border border-solid border-outline rounded-sm px-1 py-0.5">
                    {`.${extension}`}
                  </code>
                </button>
              </MenuItem>
            );
          })
        }
      </div>
    </Menu>
  );
};

export default CvFormatsMenu;
