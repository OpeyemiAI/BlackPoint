/* eslint-disable @typescript-eslint/no-explicit-any */
import { classNames } from 'primereact/utils';

const TRANSITIONS = {
  overlay: {
    timeout: 150,
    classNames: {
      enter: 'opacity-0 scale-75',
      enterActive:
        'opacity-100 !scale-100 transition-transform transition-opacity duration-150 ease-in',
      exit: 'opacity-100',
      exitActive: '!opacity-0 transition-opacity duration-150 ease-linear',
    },
  },
  enterFromClass: 'opacity-0 scale-75',
  enterActiveClass: 'transition-transform transition-opacity duration-150 ease-in',
  leaveActiveClass: 'transition-opacity duration-150 ease-linear',
  leaveToClass: 'opacity-0',
};

const PrimeReactConfig: any = {
  datatable: {
    root: ({ props }: any) => ({
      className: classNames('relative', {
        'flex flex-col h-full': props.scrollable && props.scrollHeight === 'flex',
      }),
    }),
    loadingoverlay: {
      className: classNames(
        'fixed w-full h-full t-0 l-0 bg-gray-100/40',
        'transition duration-200',
        'absolute flex items-center justify-center z-2'
      ),
    },

    loadingicon: 'w-8 h-8',
    wrapper: ({ props }: any) => ({
      className: classNames({
        relative: props.scrollable,
        'flex flex-col grow h-full': props.scrollable && props.scrollHeight === 'flex',
      }),
    }),
    header: ({ props }: any) => ({
      className: classNames(
        'text-slate-700 border-gray-300 font-bold p-4',
        props.showGridlines ? 'border-x border-t border-b-0' : 'border-y border-x-0'
      ),
    }),
    table: 'w-full border-spacing-0',
    thead: ({ context }: any) => ({
      className: classNames({
        'top-0 z-[1]': context.scrollable,
      }),
    }),
    tbody: ({ props, context }: any) => ({
      className: classNames({
        'sticky z-[1]': props.frozenRow && context.scrollable,
      }),
    }),
    tfoot: ({ context }: any) => ({
      className: classNames({
        'bg-slate-50 bottom-0 z-[1]': context.scrollable,
      }),
    }),
    footer: {
      className: classNames(
        'bg-slate-50 text-slate-700 border-t-0 border-b border-x-0 border-gray-300 font-bold p-4'
      ),
    },
    column: {
      headercell: ({ context, props }: any) => ({
        className: classNames(
          'text-left border-0 border-b border-solid border-gray-300 font-bold',
          'transition duration-200',
          context?.size === 'small' ? 'p-2' : context?.size === 'large' ? 'p-5' : 'p-4', // Size
          context.sorted ? 'bg-blue-50 text-blue-700' : 'text-slate-700', // Sort
          {
            'sticky z-[1]': props.frozen || props.frozen === '', // Frozen Columns
            'border-x border-y': context?.showGridlines,
            'overflow-hidden space-nowrap border-y relative bg-clip-padding':
              context.resizable, // Resizable
          }
        ),
      }),
      headercontent: 'flex items-center',
      bodycell: ({ props, context }: any) => ({
        className: classNames(
          'text-left border-0 border-b border-solid border-gray-300',
          context?.size === 'small' ? 'p-2' : context?.size === 'large' ? 'p-5' : 'p-4', // Size
          {
            'sticky bg-inherit': props && (props.frozen || props.frozen === ''), // Frozen Columns
            'border-x border-y': context.showGridlines,
          }
        ),
      }),
      footercell: ({ context }: any) => ({
        className: classNames(
          'text-left border-0 border-b border-solid border-gray-300 font-bold',
          'bg-slate-50 text-slate-700',
          'transition duration-200',
          context?.size === 'small' ? 'p-2' : context?.size === 'large' ? 'p-5' : 'p-4', // Size
          {
            'border-x border-y': context.showGridlines,
          }
        ),
      }),
      sorticon: ({ context }: any) => ({
        className: classNames(
          'ml-2',
          context.sorted ? 'text-blue-700' : 'text-slate-700'
        ),
      }),
      sortbadge: {
        className: classNames(
          'flex items-center justify-center align-middle',
          'rounded-[50%] w-[1.143rem] leading-[1.143rem] ml-2',
          'text-blue-700 bg-blue-50'
        ),
      },
      columnfilter: 'inline-flex items-center ml-auto',
      filteroverlay: {
        className: classNames(
          'bg-white text-gray-600 border-0 rounded-md min-w-[12.5rem]'
        ),
      },
      filtermatchmodedropdown: {
        root: 'min-[0px]:flex mb-2',
      },
      filterrowitems: 'm-0 p-0 py-3 list-none ',
      filterrowitem: ({ context }: any) => ({
        className: classNames(
          'm-0 py-3 px-5 bg-transparent',
          'transition duration-200',
          context?.highlighted ? 'text-blue-700 bg-blue-100 ' : 'text-gray-600 '
        ),
      }),
      filteroperator: {
        className: classNames(
          'px-5 py-3 border-b border-solid border-gray-300 text-slate-700 bg-slate-50 rounded-t-md'
        ),
      },
      filteroperatordropdown: {
        root: 'min-[0px]:flex',
      },
      filterconstraint: 'p-5 border-b border-solid border-gray-300 ',
      filteraddrule: 'py-3 px-5',
      filteraddrulebutton: {
        root: 'justify-center w-full min-[0px]:text-sm',
        label: 'flex-auto grow-0',
        icon: 'mr-2',
      },
      filterremovebutton: {
        root: 'ml-2',
        label: 'grow-0',
      },
      filterbuttonbar: 'flex items-center justify-between p-5',
      filterclearbutton: {
        root: 'w-auto min-[0px]:text-sm border-blue-500 text-blue-500 px-4 py-3',
      },
      filterapplybutton: {
        root: 'w-auto min-[0px]:text-sm px-4 py-3',
      },
      filtermenubutton: ({ context }: any) => ({
        className: classNames(
          'inline-flex justify-center items-center cursor-pointer no-underline overflow-hidden relative ml-2',
          'w-8 h-8 rounded-[50%]',
          'transition duration-200',
          'hover:text-slate-700 hover:bg-gray-300/20', // Hover
          'focus:outline-0 focus:outline-offset-0 focus:shadow-[0_0_0_0.2rem_rgba(191,219,254,1)]', // Focus
          {
            'bg-blue-50 text-blue-700': context.active,
          }
        ),
      }),
      headerfilterclearbutton: ({ context }: any) => ({
        className: classNames(
          'inline-flex justify-center items-center cursor-pointer no-underline overflow-hidden relative',
          'text-left bg-transparent m-0 p-0 border-none select-none ml-2',
          {
            invisible: !context.hidden,
          }
        ),
      }),
      columnresizer:
        'block absolute top-0 right-0 m-0 w-2 h-full p-0 cursor-col-resize border border-transparent',
      rowreordericon: 'cursor-move',
      roweditorinitbutton: {
        className: classNames(
          'inline-flex items-center justify-center overflow-hidden relative',
          'text-left cursor-pointer select-none',
          'w-8 h-8 border-0 rounded-[50%]',
          'transition duration-200',
          'text-slate-700 border-transparent',
          'focus:outline-0 focus:outline-offset-0 focus:shadow-[0_0_0_0.2rem_rgba(191,219,254,1)]', //Focus
          'hover:text-slate-700 hover:bg-gray-300/20' //Hover
        ),
      },
      roweditorsavebutton: {
        className: classNames(
          'inline-flex items-center justify-center overflow-hidden relative',
          'text-left cursor-pointer select-none',
          'w-8 h-8 border-0 rounded-[50%]',
          'transition duration-200',
          'text-slate-700 border-transparent',
          'focus:outline-0 focus:outline-offset-0 focus:shadow-[0_0_0_0.2rem_rgba(191,219,254,1)]', //Focus
          'hover:text-slate-700 hover:bg-gray-300/20' //Hover
        ),
      },
      roweditorcancelbutton: {
        className: classNames(
          'inline-flex items-center justify-center overflow-hidden relative',
          'text-left cursor-pointer select-none',
          'w-8 h-8 border-0 rounded-[50%]',
          'transition duration-200',
          'text-slate-700 border-transparent',
          'focus:outline-0 focus:outline-offset-0 focus:shadow-[0_0_0_0.2rem_rgba(191,219,254,1)]', //Focus
          'hover:text-slate-700 hover:bg-gray-300/20' //Hover
        ),
      },
      radioButton: {
        className: classNames(
          'relative inline-flex cursor-pointer select-none align-bottom',
          'w-6 h-6'
        ),
      },
      radioButtonInput: {
        className: classNames(
          'w-full h-full top-0 left-0 absolute appearance-none select-none',
          'p-0 m-0 opacity-0 z-[1] rounded-[50%] outline-none',
          'cursor-pointer peer'
        ),
      },
      radioButtonBox: ({ context }: any) => ({
        className: classNames(
          'flex items-center justify-center',
          'h-6 w-6 rounded-full border-2 text-gray-700 transition duration-200 ease-in-out',
          context.checked
            ? 'border-blue-500 bg-blue-500  peer-hover:bg-blue-700 peer-hover:border-blue-700'
            : 'border-gray-300 bg-white peer-hover:border-blue-500',
          {
            'hover:border-blue-500 focus:shadow-input-focus focus:outline-none focus:outline-offset-0':
              !context.disabled,
            'cursor-default opacity-60': context.disabled,
          }
        ),
      }),
      radioButtonIcon: ({ context }: any) => ({
        className: classNames(
          'transform rounded-full',
          'block h-3 w-3 bg-white transition duration-200 ',
          {
            'backface-hidden scale-10 invisible': context.checked === false,
            'visible scale-100 transform': context.checked === true,
          }
        ),
      }),
      headercheckboxwrapper: {
        className: classNames(
          'cursor-pointer inline-flex relative select-none align-bottom',
          'w-6 h-6'
        ),
      },
      headercheckbox: ({ context }: any) => ({
        className: classNames(
          'flex items-center justify-center',
          'border-2 w-6 h-6 text-gray-600 rounded-lg transition-colors duration-200',
          context.checked
            ? 'border-blue-500 bg-blue-500  '
            : 'border-gray-300 bg-white  ',
          {
            'hover:border-blue-500 focus:outline-none focus:outline-offset-0 focus:shadow-[0_0_0_0.2rem_rgba(191,219,254,1)]':
              !context.disabled,
            'cursor-default opacity-60': context.disabled,
          }
        ),
      }),
      headercheckboxicon: 'w-4 h-4 transition-all duration-200 text-white text-base ',
      checkboxwrapper: {
        className: classNames(
          'cursor-pointer inline-flex relative select-none align-bottom',
          'w-6 h-6'
        ),
      },
      checkbox: ({ context }: any) => ({
        className: classNames(
          'flex items-center justify-center',
          'border-2 w-6 h-6 text-gray-600 rounded-lg transition-colors duration-200',
          context.checked ? 'border-blue-500 bg-blue-500' : 'border-gray-300 bg-white',
          {
            'hover:border-blue-500 focus:outline-none focus:outline-offset-0 focus:shadow-[0_0_0_0.2rem_rgba(191,219,254,1)]':
              !context.disabled,
            'cursor-default opacity-60': context.disabled,
          }
        ),
      }),
      checkboxicon: 'w-4 h-4 transition-all duration-200 text-white text-base ',
      transition: TRANSITIONS.overlay,
    },
    bodyrow: ({ context }: any) => ({
      className: classNames(
        context.selected ? 'bg-gray-100 ' : 'text-gray-600 ',
        context.stripedRows
          ? context.index % 2 === 0
            ? 'bg-white text-gray-600 '
            : 'bg-blue-50/50 text-gray-600'
          : '',
        'transition duration-200',
        'focus:outline focus:outline-[0.15rem] focus:outline-blue-200 focus:outline-offset-[-0.15rem]', // Focus
        {
          'cursor-pointer': context.selectable,
          'hover:bg-gray-300/20 hover:text-gray-600':
            context.selectable && !context.selected, // Hover
        }
      ),
    }),
    rowexpansion: 'bg-white text-gray-600 ',
    rowgroupheader: {
      className: classNames(
        'sticky z-[1]',
        'bg-white text-gray-600',
        'transition duration-200'
      ),
    },
    rowgroupfooter: {
      className: classNames(
        'sticky z-[1]',
        'bg-white text-gray-600',
        'transition duration-200'
      ),
    },
    rowgrouptoggler: {
      className: classNames(
        'text-left m-0 p-0 cursor-pointer select-none',
        'inline-flex items-center justify-center overflow-hidden relative',
        'w-8 h-8 text-gray-500 border-0 bg-transparent rounded-[50%]',
        'transition duration-200'
      ),
    },
    rowgrouptogglericon: 'inline-block w-4 h-4',
    resizehelper: 'absolute hidden w-px z-10 bg-blue-500',
  },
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
        'outline-none outline-offset-0 shadow-[0_0_0_0.2rem_rgba(191,219,254,1)]':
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
          'outline-none outline-offset-0 shadow-[0_0_0_0.2rem_rgba(191,219,254,1)] ':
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
        'bg-gray-300 ',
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
          '-ml-4 border-2 border-white': state.isNestedInAvatarGroup,
        }
      ),
    }),
    image: 'h-full w-full',
  },
  avatargroup: {
    root: 'flex items-center',
  },

  confirmpopup: {
    root: {
      className: classNames(
        'bg-white text-gray-700 border-accent-foreground rounded-md shadow-lg border',
        'z-40 transform origin-center',
        'mt-3 absolute left-0 top-0',
        'before:absolute before:w-0 before:-top-3 before:right-0 before:h-0 before:border-transparent before:border-solid before:mr-6 before:border-x-[0.75rem] before:border-b-[0.75rem] before:border-t-0 before:border-b-white dark:before:border-b-violet-500'
        // 'dark:border dark:border-blue-900/40 dark:bg-gray-900  dark:text-white/80'
      ),
    },
    content: 'p-5 items-center flex',
    icon: 'text-2xl',
    message: 'ml-4',
    footer: 'text-right px-5 py-5 pt-0 flex flex-row justify-end gap-3',
    transition: TRANSITIONS.overlay,
  },
};

export default PrimeReactConfig;
