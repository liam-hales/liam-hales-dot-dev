import { Fragment, FunctionComponent, ReactElement, ReactNode } from 'react';
import { Menu as HeadlessMenu, MenuButton, MenuItems, MenuItemsProps } from '@headlessui/react';
import { BaseProps } from '../../types';

/**
 * The `Menu` component props
 */
interface Props extends BaseProps {
  readonly anchor?: MenuItemsProps['anchor'];
  readonly isDisabled?: boolean;
  readonly button: ReactElement;
  readonly children: ReactNode;
}

/**
 * Used to render a menu which can
 * be opened and closed
 *
 * @param props The component props
 * @returns The `Menu` component
 */
const Menu: FunctionComponent<Props> = ({ className, anchor = 'top start', isDisabled = false, button, children }): ReactElement<Props> => {
  return (
    <HeadlessMenu>
      <MenuButton
        as={Fragment}
        disabled={isDisabled}
      >
        {button}
      </MenuButton>
      <MenuItems
        className={`${className ?? ''} flex flex-col items-start gap-y-3 border border-solid border-outline bg-base rounded-xl [--anchor-gap:8px] p-2 no-scrollbar shadow-sm transition ease-out duration-100 data-closed:translate-y-2 data-closed:opacity-0`}
        transition={true}
        anchor={anchor}
      >
        {children}
      </MenuItems>
    </HeadlessMenu>
  );
};

export default Menu;
