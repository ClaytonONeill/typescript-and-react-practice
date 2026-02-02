interface ErrorMessageProps {
  errorMessage: string;
  //   retryFetch: () => Promise<void>;
}

export default function ErrorMessage({ errorMessage }: ErrorMessageProps) {
  return (
    <>
      <h1>{errorMessage}</h1>
      {/* <button onClick={retryFetch}>Retry?</button> */}
    </>
  );
}
