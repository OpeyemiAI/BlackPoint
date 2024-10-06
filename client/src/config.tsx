import { classNames } from 'primereact/utils';

const PrimeReactConfig: any = {
  inputotp: {
    root: { className: 'flex items-center gap-2' },
    input: {
      root: {
        className: classNames(
          'box-border text-center w-16 h-16 p-3 text-slate-900 border-2 text-[#74787B] border-gray-300 rounded-lg font-medium transition-all duration-200',
          'hover:border-accent',
          'focus:border-primary outline-none'
        ),
      },
    },
  },
  dialog: {
    root: ({ state }: { state: any }) => ({
      className: classNames(
        'rounded-lg shadow-lg border-0',
        'max-h-[90%] transform scale-100',
        'm-0 w-[50vw]',
        {
          'transition-none transform-none !w-screen !h-screen !max-h-full !top-0 !left-0':
            state.maximized,
        }
      ),
    }),
    header: {
      className: classNames(
        'flex items-center justify-between shrink-0',
        'bg-white text-gray-800 border-t-0  rounded-tl-lg rounded-tr-lg p-6'
      ),
    },
    headerTitle: { className: 'font-bold text-lg' },
    headerIcons: { className: 'flex items-center' },
    closeButton: {
      className: classNames(
        'flex items-center justify-center overflow-hidden relative',
        'w-8 h-8 text-gray-500 border-0 bg-transparent rounded-full transition duration-200 ease-in-out mr-2 last:mr-0',
        'hover:text-gray-700 hover:border-transparent hover:bg-gray-200',
        'focus:outline-none focus:outline-offset-0 focus:shadow-[0_0_0_0.2rem_rgba(124,82,244,1)]' // focus
      ),
    },
    closeButtonIcon: 'w-4 h-4 inline-block',
    content: ({ state }: any) => ({
      className: classNames(
        'overflow-y-auto',
        'bg-white text-gray-700 px-6 pb-8 pt-0',
        'rounded-bl-lg rounded-br-lg',
        {
          grow: state.maximized,
        }
      ),
    }),
    footer: {
      className: classNames(
        'shrink-0 ',
        'border-t-0 bg-white text-gray-700 px-6 pb-6 text-right rounded-b-lg'
      ),
    },
    mask: ({ state }: any) => ({
      className: classNames('transition duration-200', {
        'bg-black/40': state.containerVisible,
      }),
    }),
    transition: ({ props }: any) => {
      return props.position === 'top'
        ? {
            enterFromClass:
              'opacity-0 scale-75 translate-x-0 -translate-y-full translate-z-0',
            enterActiveClass: 'transition-all duration-200 ease-out',
            leaveActiveClass: 'transition-all duration-200 ease-out',
            leaveToClass:
              'opacity-0 scale-75 translate-x-0 -translate-y-full translate-z-0',
          }
        : props.position === 'bottom'
          ? {
              enterFromClass: 'opacity-0 scale-75 translate-y-full',
              enterActiveClass: 'transition-all duration-200 ease-out',
              leaveActiveClass: 'transition-all duration-200 ease-out',
              leaveToClass:
                'opacity-0 scale-75 translate-x-0 translate-y-full translate-z-0',
            }
          : props.position === 'left' ||
              props.position === 'top-left' ||
              props.position === 'bottom-left'
            ? {
                enterFromClass:
                  'opacity-0 scale-75 -translate-x-full translate-y-0 translate-z-0',
                enterActiveClass: 'transition-all duration-200 ease-out',
                leaveActiveClass: 'transition-all duration-200 ease-out',
                leaveToClass:
                  'opacity-0 scale-75  -translate-x-full translate-y-0 translate-z-0',
              }
            : props.position === 'right' ||
                props.position === 'top-right' ||
                props.position === 'bottom-right'
              ? {
                  enterFromClass:
                    'opacity-0 scale-75 translate-x-full translate-y-0 translate-z-0',
                  enterActiveClass: 'transition-all duration-200 ease-out',
                  leaveActiveClass: 'transition-all duration-200 ease-out',
                  leaveToClass:
                    'opacity-0 scale-75 opacity-0 scale-75 translate-x-full translate-y-0 translate-z-0',
                }
              : {
                  enterFromClass: 'opacity-0 scale-75',
                  enterActiveClass: 'transition-all duration-200 ease-out',
                  leaveActiveClass: 'transition-all duration-200 ease-out',
                  leaveToClass: 'opacity-0 scale-75',
                };
    },
  },
  rating: {
    root: ({ props }: any) => ({
      className: classNames('relative flex items-center', 'gap-2', {
        'opacity-60 select-none pointer-events-none cursor-default': props.disabled,
      }),
    }),
    cancelitem: ({ context }: any) => ({
      className: classNames('inline-flex items-center cursor-pointer', {
        'outline-none outline-offset-0 shadow-[0_0_0_0.2rem_rgba(191,219,254,1)] dark:shadow-[0_0_0_0.2rem_rgba(147,197,253,0.5)]':
          context && context.focused,
      }),
    }),
    cancelicon: {
      className: classNames('text-red-500', 'w-5 h-5', 'transition duration-200 ease-in'),
    },
    item: ({ props, context }: any) => ({
      className: classNames(
        'inline-flex items-center',
        {
          'cursor-pointer': !props.readOnly,
          'cursor-default': props.readOnly,
        },
        {
          'outline-none outline-offset-0 shadow-[0_0_0_0.2rem_rgba(191,219,254,1)] dark:shadow-[0_0_0_0.2rem_rgba(147,197,253,0.5)]':
            context.focused,
        }
      ),
    }),
    officon: {
      className: classNames(
        'text-gray-700 hover:text-blue-400',
        'w-4 h-4',
        'transition duration-200 ease-in'
      ),
    },
    onicon: {
      className: classNames(
        'text-[#D9B100]',
        'w-4 h-4',
        'transition duration-200 ease-in'
      ),
    },
  },
  avatar: {
    root: ({ props, state }: any) => ({
      className: classNames(
        'flex items-center justify-center',
        'bg-gray-300 dark:bg-gray-800',
        {
          'rounded-lg': props.shape == 'square',
          'rounded-full': props.shape == 'circle',
        },
        {
          'text-base h-8 w-8': props.size == null || props.size == 'normal',
          'w-12 h-12 text-xl': props.size == 'large',
          'w-16 h-16 text-2xl': props.size == 'xlarge',
        },
        {
          '-ml-4 border-2 border-white dark:border-gray-900': state.isNestedInAvatarGroup,
        }
      ),
    }),
    image: 'h-full w-full',
  },
  avatargroup: {
    root: 'flex items-center',
  },
};

export default PrimeReactConfig;
