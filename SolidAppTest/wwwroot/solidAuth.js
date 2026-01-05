import {
    login,
    handleIncomingRedirect,
    getDefaultSession
} from "https://cdn.skypack.dev/@inrupt/solid-client-authn-browser";


const session = getDefaultSession();
window.solidAuth = {
    login: async function (issuer) {
        await login({
            oidcIssuer: issuer,
            redirectUrl: window.location.origin + "/login",
            clientName: "Blazor Solid App"
        });
    },
    handleRedirect: async function () {
        await handleIncomingRedirect();
        return session.info.isLoggedIn;
    },
    getWebId: function () {
        return session.info.webId;
    },

    fetchText: async function (url) {
        const response = await session.fetch(url);
        if (!response.ok) {
            throw new Error("Error " + response.status);
        }
        return await response.text();
    },
    createFile: async function (url, content) {
        const response = await session.fetch(url, {
            method: "PUT",
            headers: {
                "Content-Type": "text/plain"
            },
            body: content
        });
        if (!response.ok) {
            throw new Error("Error " + response.status);
        }
        return "Archivo creado";
    },
    createContainer: async function (url) {
        const response = await session.fetch(url, {
            method: "PUT",
            headers: {
                "Content-Type": "text/turtle"
            },
            body: content
        });
        if (!response.ok) {
            throw new Error("Error " + response.status);
        }
        return "Folder creado";
    },
     createContainer: async function (url) {
        const response = await session.fetch(url, {
            method: "PUT",
            headers: {
                "Content-Type": "text/turtle",
                "Link": '<http://www.w3.org/ns/ldp#BasicContainer>; rel="type"'
            }
        });
        if (!response.ok) {
            throw new Error("Error " + response.status);
        }
        return "Carpeta creada";
    },

    listContainer: async function (containerUrl) {
        const response = await session.fetch(containerUrl, {
            headers: {
                "Accept": "text/turtle"
            }
        });
        if (!response.ok) {
            throw new Error("Error " + response.status);
        }
        const turtle = await response.text();
        const lines = turtle.split("\n");
        const items = [];
        for (const line of lines) {
          
            const match = line.match(/<([^>]+)>.*ldp:(Container|Resource)/);
            if (match) {
                items.push({
                    name: match[1],
                    type: match[2]
                });
            }
        }
        return items;
    },
    uploadBinaryFile: async function (url, base64, contentType) {
        const binary = Uint8Array.from(atob(base64), c => c.charCodeAt(0));
        const response = await session.fetch(url, {
            method: "PUT",
            headers: {
                "Content-Type": contentType
            },
            body: binary
        });
        if (!response.ok) {
            throw new Error("Error " + response.status);
        }
        return "Archivo subido";
    }
};
