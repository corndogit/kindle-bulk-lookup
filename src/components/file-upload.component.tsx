import { useState } from "preact/hooks";

const divider = "==========";
const parseKindleHighlights = (fileContents: string): string[] => {
  const clips = fileContents.split(divider);
  const highlights = clips.map((s) =>
    s.split(/[\r\n]+/).filter((line) => !!line)
  );
  return [
    ...new Set(
      highlights.filter((lines) => lines.length >= 3).map((lines) => lines[2])
    ),
  ];
};

export function FileUpload() {
  const [highlights, setHighlights] = useState<string[]>([]);
  const handleFileUpload = (event) => {
    const file: File = event.target.files?.[0];
    if (file) {
      file.text().then((content) => {
        setHighlights(parseKindleHighlights(content));
      });
    }
  };

  return (
    <section id="lookup">
      <input type="file" onChange={handleFileUpload}>
        Upload file
      </input>

      {highlights.length > 0 && (
        <>
          <h3>Highlighted phrases - {highlights.length}</h3>
          <ul>
            {highlights.map((highlight) => {
              return <li>{highlight}</li>;
            })}
          </ul>
        </>
      )}
    </section>
  );
}
