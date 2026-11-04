import { describe, expect, it } from "vitest";

import { channelLabel } from "./useChannelSessions";

// Medido em 2026-11-04: o diálogo "Excluir" mostrava `org_8cf5ed73_89b6…`, o
// identificador interno da sessão no WhatsApp, e o texto sem espaços rebentava
// a largura do diálogo. O rótulo é para pessoas: nunca o nome técnico.
describe("channelLabel", () => {
  const sessao = "org_8cf5ed73_89b68f6f916d4d4a8daac9b61df7a45b";

  it("sem nome nem telefone, diz 'Número sem nome' e não o identificador interno", () => {
    expect(channelLabel({ display_name: "", phone_number: null, waha_session_name: sessao })).toBe(
      "Número sem nome",
    );
  });

  it("número só com dígitos ganha o +", () => {
    expect(
      channelLabel({ display_name: "", phone_number: "258840270949", waha_session_name: sessao }),
    ).toBe("+258840270949");
  });

  it("prefere o nome, depois o telefone", () => {
    expect(
      channelLabel({
        display_name: "Vendas",
        phone_number: "+258840000000",
        waha_session_name: sessao,
      }),
    ).toBe("Vendas");
    expect(
      channelLabel({ display_name: "", phone_number: "+258840000000", waha_session_name: sessao }),
    ).toBe("+258840000000");
  });
});
