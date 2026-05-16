import logo from "../images/logo.png";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="container-x py-10">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <a href="#inicio" aria-label="Studio Barber 33">
            <img src={logo} alt="Studio Barber 33" className="h-16 w-auto" />
          </a>
          <nav className="flex flex-wrap items-center gap-6 text-sm text-slate-600 dark:text-slate-400">
            <a href="#servicos" className="hover:text-brand-600 dark:hover:text-brand-400">Serviços</a>
            <a href="#sobre" className="hover:text-brand-600 dark:hover:text-brand-400">Sobre</a>
            <a href="#agendar" className="hover:text-brand-600 dark:hover:text-brand-400">Agendar</a>
            <a href="#contato" className="hover:text-brand-600 dark:hover:text-brand-400">Contato</a>
          </nav>
        </div>
        <div className="mt-8 border-t border-slate-100 pt-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-500">
          © {new Date().getFullYear()} Studio Barber 33. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
