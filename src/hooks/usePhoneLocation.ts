import { useLocationStore } from '@/store/locationStore';

export const usePhoneLocation = () => {
  const permission = useLocationStore((state) => state.permission);
  const location = useLocationStore((state) => state.location);
  const isLoading = useLocationStore((state) => state.isLoading);
  const error = useLocationStore((state) => state.error);
  const requestAndCaptureLocation = useLocationStore((state) => state.requestAndCaptureLocation);

  return {
    permission,
    location,
    isLoading,
    error,
    requestAndCaptureLocation,
  };
};

