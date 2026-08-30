CYBER ACADEMY - ACESSO PELA REDE LOCAL

1. Os computadores precisam estar na mesma rede Wi-Fi/Ethernet.
2. Execute allow-firewall-private.bat UMA VEZ como administrador.
3. Execute start-server.bat.
4. O terminal mostrara um endereco como:
   http://192.168.1.10:3000
5. No outro computador, abra esse endereco no navegador.

IMPORTANTE:
- localhost:3000 funciona apenas no computador servidor.
- Use o endereco IPv4 mostrado pelo servidor no outro computador.
- O firewall e liberado apenas para o perfil de rede PRIVADO.
- Nao use esta configuracao como servidor publico na internet. Para isso, use HTTPS e uma configuracao de producao.

Se o outro computador nao conectar:
- confirme que ambos estao na mesma rede;
- no Windows do servidor, confira se a rede esta como Privada;
- confira se o servidor continua aberto no terminal;
- confira se a porta 3000 esta liberada no firewall.
