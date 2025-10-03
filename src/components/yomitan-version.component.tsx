import { effect, signal } from "@preact/signals";

const yomitanVersion = signal("");

export function YomitanVersion() {
  effect(() => {
    fetch("http://localhost:19633/yomitanVersion", { method: "POST" })
      .then((res) => res.json())
      .then((body) => (yomitanVersion.value = body.version))
      .catch(() => (yomitanVersion.value = "Unknown"));
  });

  return <p>Yomitan version: {yomitanVersion}</p>;
}
