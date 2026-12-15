import {
  StreamCall,
  StreamVideo,
  StreamVideoClient,
  type Call,
} from '@stream-io/video-react-native-sdk';

let client: StreamVideoClient | null = null;

/** Connects to Stream, or returns the client that is already connected for this user. */
export function getStreamClient(
  apiKey: string,
  user: { id: string; name?: string; image?: string },
  tokenProvider: () => Promise<string>,
) {
  client = StreamVideoClient.getOrCreateInstance({ apiKey, user, tokenProvider });
  return client;
}

/** Call this when the user signs out. */
export async function disconnectStream() {
  const previousClient = client;
  client = null;
  await previousClient?.disconnectUser();
}

/** Shows nothing. It lets Stream follow the network and the app state during a call. */
export function StreamCallSession({ call }: { call: Call | null }) {
  if (!client || !call) {
    return null;
  }
  return (
    <StreamVideo client={client}>
      <StreamCall call={call} />
    </StreamVideo>
  );
}
