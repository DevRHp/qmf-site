const Footer = () => (
  <footer className="py-8 border-t border-border bg-background">
    <div className="container text-center">
      <p className="text-sm text-muted-foreground">
        © {new Date().getFullYear()} QMF Proteções para Máquinas. Todos os direitos reservados.
      </p>
    </div>
  </footer>
);

export default Footer;
