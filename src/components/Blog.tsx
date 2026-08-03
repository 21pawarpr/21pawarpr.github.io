export default function Blog() {
  return (
    <article className="blog active" data-page="blog">
      <header>
        <h2 className="h2 article-title">Blog</h2>
      </header>

      <section className="blog-posts">
        <div className="content-card" style={{ padding: "40px", textAlign: "center" }}>
          <ion-icon
            name="hourglass-outline"
            style={{ fontSize: "48px", color: "var(--orange-yellow-crayola)" }}
          ></ion-icon>
          <h3 className="h3" style={{ marginTop: "16px" }}>
            Coming soon
          </h3>
          <p className="timeline-text" style={{ marginTop: "8px" }}>
            I'm working on some posts about distributed systems, robotics, and my move from Michigan to San Diego.
            Check back soon!
          </p>
        </div>
      </section>
    </article>
  );
}
