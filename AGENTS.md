# AGENTS — portfolio

## Publicar só com liberação explícita

**Nunca rode `pnpm run publish` nem `sls deploy` (nem qualquer coisa que altere
produção: S3 sync, invalidação de CloudFront, CloudFormation, Lambda) sem o
Abel pedir explicitamente.** Trabalho em andamento fica no dev
(`http://localhost:4321`) para ele conferir; a publicação acontece só quando
ele mandar publicar/liberar.

Se um pedido dele parecer implicar deploy ("arruma o site"), **não** é
liberação: entregue no dev e diga que está pronto para publicar.
