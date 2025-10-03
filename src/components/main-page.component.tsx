import { FileUpload } from "./file-upload.component";
import { YomitanVersion } from "./yomitan-version.component";

export function MainPage() {
  return (
    <main>
      <header>
        <h1>Kindle Bulk Lookup</h1>
        <YomitanVersion />
      </header>
      <FileUpload />
    </main>
  );
}
