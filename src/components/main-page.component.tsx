import { FileUpload } from "./file-upload.component";
import { PageTitleInput } from "./page-title-input";
import { YomitanVersion } from "./yomitan-version.component";

export function MainPage() {
  return (
    <main>
      <header>
        <h1>Kindle Bulk Lookup</h1>
        <YomitanVersion />
      </header>
      <PageTitleInput />
      <FileUpload />
    </main>
  );
}
