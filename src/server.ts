import fastify from "fastify";
import cors from "@fastify/cors";

const server = fastify({ logger: true });

server.register(cors, {
  origin: "*",
});

const teams = [
  {
    id: 1,
    name: "Ferrari",
    base: "Maranello, Italy",
  },
  {
    id: 2,
    name: "McLaren",
    base: "Woking, United Kingdom",
  },
  {
    id: 3,
    name: "Mercedes",
    base: "Brackley, United Kingdom",
  },
  {
    id: 4,
    name: "Red Bull Racing",
    base: "Milton Keynes, United Kingdom",
  },
  {
    id: 5,
    name: "Aston Martin",
    base: "Silverstone, United Kingdom",
  },
  {
    id: 6,
    name: "Alpine",
    base: "Enstone, United Kingdom",
  },
  {
    id: 7,
    name: "Williams",
    base: "Grove, United Kingdom",
  },
  {
    id: 8,
    name: "Haas",
    base: "Kannapolis, United States",
  },
  {
    id: 9,
    name: "Racing Bulls",
    base: "Faenza, Italy",
  },
  {
    id: 10,
    name: "Audi",
    base: "Hinwil, Switzerland",
  },
  {
    id: 11,
    name: "Cadillac",
    base: "Fishers, United States",
  },
];

const drivers = [
  {
    id: 1,
    name: "Max Verstappen",
    team: "Red Bull Racing",
  },
  {
    id: 2,
    name: "Lando Norris",
    team: "MacLaren",
  },
  {
    id: 3,
    name: "Lewis Hamilton",
    team: "Ferrari",
  },
  {
    id: 4,
    name: "George Russell",
    team: "Mercedes",
  },
];

server.get("/teams", async (request, response) => {
  response.type("application/json").code(200);

  return { teams };
});

server.get("/drivers", async (request, response) => {
  response.type("application/json").code(200);

  return { drivers };
});

interface DriversParams {
  id: string;
}

server.get<{ Params: DriversParams }>(
  "/drivers/:id",
  async (request, response) => {
    const id = parseInt(request.params.id);
    const driver = drivers.find((d) => d.id === id);

    if (!driver) {
      response.type("application/json").code(404);
      return { message: "Driver Not Found" };
    } else {
      response.type("application/json").code(200);
      return { driver };
    }
  },
);

server.listen({ port: 3333 }, () => {
  console.log("SERVER INIT");
});
