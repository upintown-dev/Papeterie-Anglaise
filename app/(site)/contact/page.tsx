export default function ContactPage() {
  return (
    <main className="min-h-screen bg-zinc-50 pb-20">
      <div className="container mx-auto max-w-[1920px]">
        <h1>Contact</h1>
        <p>
          Nous sommes à votre écoute pour toute question ou demande de service.
          Vous pouvez nous contacter par email, par téléphone ou par formulaire
          de contact.
        </p>
        <form>
          <input type="text" placeholder="Nom" />
          <input type="email" placeholder="Email" />
          <textarea placeholder="Message" />
          <button type="submit">Envoyer</button>
        </form>
      </div>
    </main>
  );
}
