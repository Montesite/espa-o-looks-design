import Header from "@/components/Header";

const Vitrine = () => {
  return (
    <div className="h-screen overflow-hidden flex flex-col bg-background">
      <Header />
      <main className="flex-1" style={{ marginTop: "80px", height: "calc(100vh - 80px - 63px)" }}>
        <iframe
          src="https://espacolooks.egestor.com.br/vitrine/"
          title="Demonstração de Vitrine"
          className="w-full h-full border-none"
          allowFullScreen
        />
      </main>
    </div>
  );
};

export default Vitrine;
