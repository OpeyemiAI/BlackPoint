import Button from '@/components/ui/Button';

export default function NotFound() {
  return (
    <main className="relative flex h-screen max-h-screen flex-col justify-between overflow-hidden md:flex-row">
      <div className="flex h-full flex-col items-start p-4 text-primary sm:p-12 md:p-16">
        <div className="mt-5 text-3xl md:text-5xl">
          <h1 className="font-bold">Ooops...</h1>
          <p className="mt-1 font-light md:mt-4">Page not found</p>
        </div>
        <p className="mt-6 max-w-sm">
          The page you are looking for doesn&apos;t exist or an other error occurred, go
          back to home page.
        </p>
        <Button
          className="z-50 mt-12 w-48 cursor-pointer rounded-sm"
          onClick={() => {
            if (window.history.length > 2) {
              window.history.back();
            } else {
              // No previous route to go back to.
              window.location.href = '/';
            }
          }}
        >
          Go back
        </Button>
      </div>
      <div>
        <img
          src="./assets/404.png"
          alt="404"
          className="absolute bottom-16 right-4 h-[50vh] sm:right-8 md:right-16 md:h-[80vh]"
        />
      </div>
      <img
        src="./assets/vector.svg"
        className="absolute bottom-[30vh] w-full md:bottom-0"
      />
    </main>
  );
}
