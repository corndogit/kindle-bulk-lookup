import { effect, signal } from "@preact/signals";

export function YomitanVersion() {
  let yomitanVersion = signal("");
  const fetchVersion = effect(() => {
    fetch("http://localhost:19633/yomitanVersion", { method: "POST" })
      .then((res) => res.json())
      .then((body) => (yomitanVersion.value = body.version));
  });
  fetchVersion();
  return <p>Yomitan version: {yomitanVersion}</p>;
}
