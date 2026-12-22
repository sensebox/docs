---
sidebar_position: 5
title: Webserver
hide_title: false
---

import BlocklyFrame from '@site/src/components/BlocklyFrame'

# Webserver

## Webserver

Mit diesen Blöcken kann die senseBox als Webserver eingesetzt werden:

**HTTP-Server initialisieren**: Verwende diesen Block im Setup() um den HTTP-Server zu initialisieren. Über das Feld Port kannst du einstellen, über welchen Port der Server im Browser erreichbar sein soll. Standardmäßig ist hier Port 80 eingetragen.

<BlocklyFrame
  height={76}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="sensebox_initialize_http_server">
    <field name="Port">80</field>
  </block>
</xml>`}
/>

**Wenn Client verbunden ist**: Dieser Block wird in der Endlosschleife verbunden. In den freien Blockabschnitt fügst du die Blöcke ein, die ausgeführt werden sollen, wenn ein Client (z.B. ein/e Nutzer:in über den Browser) auf den Server zugreift.

<BlocklyFrame
  height={83}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="sensebox_http_on_client_connect"></block>
</xml>`}
/>

**IP-Adresse**: Dieser Block gibt dir die IP-Adresse deiner senseBox im Netzwerk zurück.

<BlocklyFrame
  height={46}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="sensebox_ip_address"></block>
</xml>`}
/>

**Methode**: Dieser Block gibt dir die Methode zurück.

<BlocklyFrame
  height={46}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="sensebox_http_method"></block>
</xml>`}
/>

**URI**: Dieser Block gibt dir die URI zurück.

<BlocklyFrame
  height={46}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="sensebox_http_uri"></block>
</xml>`}
/>

**HTTP Version**: Dieser Block gibt dir die HTTP Version zurück.

<BlocklyFrame
  height={46}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="sensebox_http_protocol_version"></block>
</xml>`}
/>

**User-Agent**: Dieser Block gibt dir den User-Agent des Clients (z.B. den Browser) zurück.

<BlocklyFrame
  height={46}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="sensebox_http_user_agent"></block>
</xml>`}
/>

**Erfolgreiche HTTP-Antwort**: Mit diesem Block kannst du eine HTTP Antwort an den Client senden, wenn dieser auf den Server zugreift. Die Antwort ist der HTML Code, der aus verschiedenen Blöcken zusammengebaut werden kann.

<BlocklyFrame
  height={102}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="sensebox_generate_http_succesful_response"></block>
</xml>`}
/>

**404 Fehler**: Dieser Block kann als mögliche HTTP Antwort gesendet werden, wenn eine fehlerhafte Seite aufgerufen wird.

<BlocklyFrame
  height={50}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="sensebox_generate_http_not_found_response"></block>
</xml>`}
/>

**HTML**: Dies ist der Grundbaustein für den HTML Code. An den Body hängst du deinen HTML Code, der den Aufbau der Website beschreibt.

<BlocklyFrame
  height={98}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="sensebox_generate_html_doc"></block>
</xml>`}
/>

**HTML-Tag**: Mit den Tags kannst du deine HTML-Seite direkt über Blockly aufbauen.

<BlocklyFrame
  height={72}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="sensebox_general_html_tag"></block>
</xml>`}
/>

**Lese HTML von SD Karte**: Diesen Block kannst du an den Grundbaustein für den HTML Code anhängen und eine .html Datei von der SD-Karte laden.

<BlocklyFrame
  height={72}
  xml={`<xml xmlns="https://developers.google.com/blockly/xml" board="MCU-S2">
  <block type="sensebox_web_readHTML">
    <field name="FILENAME">index.txt</field>
  </block>
</xml>`}
/>
| Block | Funktion |
| ---- | ----- |
|![](/img/blockly-bilder/web-server/blockly-Web-Web-1.svg)| Verwende diesen Block im Setup() um den HTTP-Server zu initialisieren. Über das Feld Port kannst du einstellen, über welchen Port der Server im Browser erreichbar sein soll. Standardmäßig ist hier Port 80 eingetragen.|
|![](/img/blockly-bilder/web-server/blockly-Web-Web-2.svg)|Dieser Block wird in der Endlosschleife verbunden. In den freien Blockabschnitt fügst du die Blöcke ein, die ausgeführt werden sollen, wenn ein Client (z.B. ein/e Nutzer:in über den Browser) auf den Server zugreift.|
| ![](/img/blockly-bilder/web-server/blockly-Web-Web-3.svg)| Dieser Block gibt dir die IP-Adresse deiner senseBox im Netzwerk zurück.|
| ![](/img/blockly-bilder/web-server/blockly-Web-Web-4.svg)|Dieser Block gibt dir die Methode zurück.|
| ![](/img/blockly-bilder/web-server/blockly-Web-Web-5.svg)| Dieser Block gibt dir die URI zurück.|
| ![](/img/blockly-bilder/web-server/blockly-Web-Web-6.svg)|Dieser Block gibt dir die HTTP Version zurück.|
| ![](/img/blockly-bilder/web-server/blockly-Web-Web-7.svg)|Mit diesem Block kannst du eine HTTP Antwort an den Client senden, wenn dieser auf den Server zugreift. Die Antwort ist der HTML Code, der aus verschiedenen Blöcken zusammengebaut werden kann.|
| ![](/img/blockly-bilder/web-server/blockly-Web-Web-8.svg)|Mit diesem Block kannst du eine HTTP Antwort an den Client senden, wenn dieser auf den Server zugreift. Die Antwort ist der HTML Code, der aus verschiedenen Blöcken zusammengebaut werden kann.|
| ![](/img/blockly-bilder/web-server/blockly-Web-Web-9.svg)|Dieser Block kann als mögliche HTTP Antwort gesendet werden, wenn eine fehlerhafte Seite aufgerufen wird.|
| ![](/img/blockly-bilder/web-server/blockly-Web-Web-10.svg)|Dies ist der Grundbaustein für den HTML Code. An den Body hängst du deinen HTML Code, der den Aufbau der Website beschreibt.|
| ![](/img/blockly-bilder/web-server/blockly-Web-Web-11.svg)|Mit den Tags kannst du deine HTML-Seite direkt über Blockly aufbauen.|
| ![](/img/blockly-bilder/web-server/blockly-Web-Web-2.svg)|Diesen Block kannst du an den Grundbaustein für den HTML Code anhängen und eine .html Datei von der SD-Karte laden.|
______________________________________________________________________________


> - [Blockly.senseBox.de](https://blockly.sensebox.de/)


