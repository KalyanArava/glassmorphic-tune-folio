import type { Playlist } from "@/data/playlist";
import { GlassTabs } from "@/components/liquid-glass/glass-tabs";

type Props = {
  playlists: Playlist[];
  activeKey: Playlist["key"];
  onSelect: (key: Playlist["key"]) => void;
};

export function PlaylistTabs({ playlists, activeKey, onSelect }: Props) {
  return (
    <GlassTabs<Playlist["key"]>
      aria-label="Playlists"
      size="md"
      value={activeKey}
      onValueChange={onSelect}
      options={playlists.map((playlist) => ({ value: playlist.key, label: playlist.label }))}
      className="mt-6 max-w-full"
    />
  );
}
