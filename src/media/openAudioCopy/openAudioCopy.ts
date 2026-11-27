import { ALL_FORMATS, BlobSource, EncodedAudioPacketSource, EncodedPacketSink, Input, type OutputFormat } from "mediabunny";

export interface AudioCopy {
  readonly source: EncodedAudioPacketSource;
  /** Copies every packet, shifted so the first video frame is at 0. */
  copy(origin: number): Promise<void>;
}

/** The file's sound, copied as it is (no re-encoding), when the output container can hold it. */
export async function openAudioCopy(file: File, format: OutputFormat): Promise<AudioCopy | null> {
  const input = new Input({ source: new BlobSource(file), formats: ALL_FORMATS });
  const track = await input.getPrimaryAudioTrack();
  const codec = await track?.getCodec();
  if (!track || !codec || !format.getSupportedAudioCodecs().includes(codec)) {
    input.dispose();
    return null;
  }
  const decoderConfig = await track.getDecoderConfig();
  const source = new EncodedAudioPacketSource(codec);
  const copy = async (origin: number): Promise<void> => {
    let meta = decoderConfig ? { decoderConfig } : undefined;
    for await (const packet of new EncodedPacketSink(track).packets()) {
      const timestamp = packet.timestamp - origin;
      if (timestamp < 0) continue;
      await source.add(packet.clone({ timestamp }), meta);
      meta = undefined;
    }
    source.close();
    input.dispose();
  };
  return { source, copy };
}
