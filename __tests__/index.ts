import request from "supertest";
import app from "../src/app.js";
import {db, Status} from "../src/constants/index.js";

const initialCourses = [
    {id: 1, name: "Node.js"},
    {id: 2, name: "React"},
    {id: 3, name: "Angular"},
    {id: 4, name: "Vue"},
];

const invalidNames = [
    {label: "a number", name: 4},
    {label: "only spaces", name: "   "},
    {label: "longer than 50 characters", name: "a".repeat(51)},
];

beforeEach(() => {
    db.courses = structuredClone(initialCourses);
});

describe("Check getCourses request", () => {
    it("returns 200 and the list of courses", async () => {
        const response = await request(app).get("/courses");

        expect(response.status).toBe(Status.OK);
        expect(response.headers["content-type"]).toMatch(/json/);
        expect(response.body).toEqual(initialCourses);
    });
});
describe("Check getCoursesById request", () => {
    it("returns 200 and the course", async () => {
        const response = await request(app).get("/courses/1");

        expect(response.status).toBe(Status.OK);
        expect(response.headers["content-type"]).toMatch(/json/);
        expect(response.body).toEqual({id: 1, name: "Node.js"});
    });
    it("returns 404 and the error message", async () => {
        const response = await request(app).get("/courses/6");

        expect(response.status).toBe(Status.NOT_FOUND);
        expect(response.headers["content-type"]).toMatch(/json/);
        expect(response.body.message).toEqual("Course not found");
    });
});
describe("Check createCourse request", () => {
    it("returns 201 and the created course", async () => {
        const response = await request(app)
            .post("/courses")
            .send({name: "NodeJS1"})
            .set("Content-Type", "application/json");

        expect(response.status).toBe(Status.CREATED);
        expect(response.headers["content-type"]).toMatch(/json/);
        expect(response.body).toEqual({id: 5, name: "NodeJS1"});
        expect(db.courses).toHaveLength(5);
    });
    it("returns 400 and the error message when the body is missing", async () => {
        const response = await request(app).post("/courses");

        expect(response.status).toBe(Status.BAD_REQUEST);
        expect(response.headers["content-type"]).toMatch(/json/);
    });
    it("returns 400 and the error message when the name is missing", async () => {
        const response = await request(app)
            .post("/courses")
            .set("Content-Type", "application/json");

        expect(response.status).toBe(Status.BAD_REQUEST);
        expect(response.headers["content-type"]).toMatch(/json/);
    });
    it.each(invalidNames)("returns 400 when the name is $label", async ({name}) => {
        const response = await request(app).post("/courses").send({name});

        expect(response.status).toBe(Status.BAD_REQUEST);
        expect(response.body.message[0].path).toEqual(["name"]);
        expect(db.courses).toHaveLength(4);
    });
    it("trims the name before saving", async () => {
        const response = await request(app).post("/courses").send({name: "  NodeJS1  "});

        expect(response.status).toBe(Status.CREATED);
        expect(response.body.name).toEqual("NodeJS1");
    });
});
describe("Check updateCourse request", () => {
    it("returns 200 and the updated course", async () => {
        const response = await request(app)
            .put("/courses/1")
            .send({name: "NodeJS1"})
            .set("Content-Type", "application/json");

        expect(response.status).toBe(Status.OK);
        expect(response.headers["content-type"]).toMatch(/json/);
        expect(response.body).toEqual({id: 1, name: "NodeJS1"});
        expect(db.courses[0]).toEqual({id: 1, name: "NodeJS1"});
    });
    it("returns 400 and the error message when the name is missing", async () => {
        const response = await request(app)
            .put("/courses/1")
            .set("Content-Type", "application/json");

        expect(response.status).toBe(Status.BAD_REQUEST);
        expect(response.headers["content-type"]).toMatch(/json/);
        expect(response.body.message[0].path).toEqual(["name"]);
    });
    it("returns 400 and the error message when the body is missing", async () => {
        const response = await request(app).put("/courses/1");

        expect(response.status).toBe(Status.BAD_REQUEST);
        expect(response.headers["content-type"]).toMatch(/json/);
        expect(response.body.message).toBeInstanceOf(Array);
    });
    it("returns 400 and the error message when the id is invalid", async () => {
        const response = await request(app)
            .put("/courses/0")
            .send({name: "NodeJS1"})
            .set("Content-Type", "application/json");

        expect(response.status).toBe(Status.BAD_REQUEST);
        expect(response.body.message[0].path).toEqual(["id"]);
    });
    it("returns 404 and the error message", async () => {
        const response = await request(app)
            .put("/courses/999")
            .send({name: "NodeJS1"})
            .set("Content-Type", "application/json");

        expect(response.status).toBe(Status.NOT_FOUND);
        expect(response.headers["content-type"]).toMatch(/json/);
        expect(response.body.message).toEqual("Course not found");
    });
    it.each(invalidNames)("returns 400 when the name is $label", async ({name}) => {
        const response = await request(app).put("/courses/1").send({name});

        expect(response.status).toBe(Status.BAD_REQUEST);
        expect(response.body.message[0].path).toEqual(["name"]);
        expect(db.courses[0]).toEqual(initialCourses[0]);
    });
    it("trims the name before saving", async () => {
        const response = await request(app).put("/courses/1").send({name: "  NodeJS1  "});

        expect(response.status).toBe(Status.OK);
        expect(response.body.name).toEqual("NodeJS1");
    });
});
describe("Check deleteCourse request", () => {
    it("returns 204 and removes the course", async () => {
        const response = await request(app).delete("/courses/1");

        expect(response.status).toBe(Status.NO_CONTENT);
        expect(response.body).toEqual({});
        expect(db.courses).toEqual(initialCourses.slice(1));
    });
    it("returns 400 and the error message when the id is invalid", async () => {
        const response = await request(app).delete("/courses/0");

        expect(response.status).toBe(Status.BAD_REQUEST);
        expect(response.body.message[0].path).toEqual(["id"]);
    });
    it("returns 404 and the error message", async () => {
        const response = await request(app).delete("/courses/999");

        expect(response.status).toBe(Status.NOT_FOUND);
        expect(response.headers["content-type"]).toMatch(/json/);
        expect(response.body.message).toEqual("Course not found");
    });
});
