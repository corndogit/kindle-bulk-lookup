export function PageTitleInput() {
  return (
    <div id="page-title-input">
      <form>
        <label>Origin: </label>
        <input
          type="text"
          onInput={(e) => {
            const pageTitle = e.currentTarget.value;
            document.title =
              pageTitle.length > 0 ? pageTitle : "Kindle Bulk Lookup";
          }}
        ></input>
      </form>
    </div>
  );
}
