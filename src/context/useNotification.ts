import {useSnackbar} from 'notistack';

export const useNotification = () => {
  const {enqueueSnackbar, closeSnackbar} = useSnackbar();

  return {
    success: (message: string) =>
        enqueueSnackbar(message, {variant: 'success', style: {backgroundColor: '#453'}},),
    error: (message: string) =>
        enqueueSnackbar(message, {variant: 'error'}),
    warning: (message: string) =>
        enqueueSnackbar(message, {variant: 'warning'}),
    info: (message: string) =>
        enqueueSnackbar(message, {variant: 'info'}),
    close: closeSnackbar,
  };
};