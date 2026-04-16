"use client";

export default function Page() {
  return (
    <div
      style={{
        background: "black",
        color: "white",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "36px", marginBottom: "10px" }}>
        Champion & Pillow
      </h1>

      <p style={{ fontSize: "18px", opacity: 0.85, marginBottom: "20px" }}>
        Power and Heart. Yin and Yang.
      </p>

      <div style={{ width: "100%", maxWidth: "640px" }}>
        <iframe
          width="100%"
          height="360"
          src="https://www.youtube.com/embed/u5XqjMYBvOY"
          title="Champion & Pillow"
          style={{ border: 0, borderRadius: "12px" }}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>

      <p style={{ marginTop: "24px", fontStyle: "italic", opacity: 0.8 }}>
        Is this the game of life?
      </p>
    </div>
  );
}
