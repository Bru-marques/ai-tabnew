import Confetti from "./components/Confetti";

const CONTENTS_URL =
  "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1";

async function getContentTotal(): Promise<number> {
  const response = await fetch(CONTENTS_URL, {
    next: { revalidate: 300 },
  });
  return Number(response.headers.get("x-pagination-total-rows") ?? 0);
}

export default async function Home() {
  const contentTotal = await getContentTotal();

  return (
    <>
      <Confetti />
      <main className="wip">
        <p className="wip__label">Work in Progress</p>
        <h1 className="wip__title">TabNews</h1>
        <p className="wip__description">
          A place to find relevant news related to technology is being built at
          the moment.
        </p>
        <p className="wip__stat">
          <span className="wip__stat-value">
            {contentTotal.toLocaleString("pt-BR")}
          </span>
          <span className="wip__stat-label">
            pieces of content released on TabNews
          </span>
        </p>
        <a
          className="wip__link"
          href="https://www.tabnews.com.br"
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit the official website →
        </a>
      </main>
    </>
  );
}
