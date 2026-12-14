import request from "supertest";
import app from "../src/app.js";
import {Status} from "../src/constants/index.js";

const invalidNames = [
    {label: "a number", name: 4},
    {label: "only spaces", name: "   "},
    {
        label: "longer than 50 characters",
        name: "a".repeat(51),
    },
];

const getExistedId = async (): Promise<number> => {
    const allCourses = await request(app).get("/courses");

    return allCourses.body[0].id;
};

describe("Check getCourses request", () => {
    it("returns 200 and the list of courses", async () => {
        const response = await request(app).get("/courses");

        expect(response.status).toBe(Status.OK);
        expect(response.headers["content-type"]).toMatch(
            /json/,
        );
        expect(response.body).toBeTruthy();
    });
});
describe("Check getCourseById request", () => {
    it("returns 200 and the course", async () => {
        const courseId = await getExistedId();
        const response = await request(app).get(
            `/courses/${courseId}`,
        );

        expect(response.status).toBe(Status.OK);
        expect(response.headers["content-type"]).toMatch(
            /json/,
        );
        expect(response.body).toBeTruthy();
    });
    it("returns 404 and the error message", async () => {
        const response = await request(app).get(
            "/courses/9999999",
        );

        expect(response.status).toBe(Status.NOT_FOUND);
        expect(response.headers["content-type"]).toMatch(
            /json/,
        );
        expect(response.body.message).toEqual(
            "Course not found",
        );
    });
});
describe("Check createCourse request", () => {
    it("returns 201 and the created course", async () => {
        const response = await request(app)
            .post("/courses")
            .send({name: "NodeJS1"})
            .set("Content-Type", "application/json");

        expect(response.status).toBe(Status.CREATED);
        expect(response.headers["content-type"]).toMatch(
            /json/,
        );
        expect(response.body.name).toBe("NodeJS1");
    });
    it("returns 400 and the error message when the body is missing", async () => {
        const response =
            await request(app).post("/courses");

        expect(response.status).toBe(Status.BAD_REQUEST);
        expect(response.headers["content-type"]).toMatch(
            /json/,
        );
    });
    it("returns 400 and the error message when the name is missing", async () => {
        const response = await request(app)
            .post("/courses")
            .set("Content-Type", "application/json");

        expect(response.status).toBe(Status.BAD_REQUEST);
        expect(response.headers["content-type"]).toMatch(
            /json/,
        );
    });
    it.each(invalidNames)(
        "returns 400 when the name is $label",
        async ({name}) => {
            const response = await request(app)
                .post("/courses")
                .send({name});

            expect(response.status).toBe(
                Status.BAD_REQUEST,
            );
            expect(response.body.message[0].path).toEqual([
                "name",
            ]);
        },
    );
    it("trims the name before saving", async () => {
        const response = await request(app)
            .post("/courses")
            .send({name: "  NodeJS1  "});

        expect(response.status).toBe(Status.CREATED);
        expect(response.body.name).toEqual("NodeJS1");
    });
});
describe("Check updateCourse request", () => {
    it("returns 200 and the updated course", async () => {
        const courseId = await getExistedId();
        const name = `NodeJS1${Math.random().toString()}`;

        const response = await request(app)
            .put(`/courses/${courseId}`)
            .send({name: name})
            .set("Content-Type", "application/json");

        expect(response.status).toBe(Status.OK);
        expect(response.headers["content-type"]).toMatch(
            /json/,
        );
        expect(response.body).toEqual({
            id: courseId,
            name: name,
        });
    });
    it("returns 400 and the error message when the name is missing", async () => {
        const courseId = await getExistedId();
        const response = await request(app)
            .put(`/courses/${courseId}`)
            .set("Content-Type", "application/json");

        expect(response.status).toBe(Status.BAD_REQUEST);
        expect(response.headers["content-type"]).toMatch(
            /json/,
        );
        expect(response.body.message[0].path).toEqual([
            "name",
        ]);
    });
    it("returns 400 and the error message when the body is missing", async () => {
        const courseId = await getExistedId();
        const response = await request(app).put(
            `/courses/${courseId}`,
        );

        expect(response.status).toBe(Status.BAD_REQUEST);
        expect(response.headers["content-type"]).toMatch(
            /json/,
        );
        expect(response.body.message).toBeInstanceOf(Array);
    });
    it("returns 400 and the error message when the id is invalid", async () => {
        const response = await request(app)
            .put("/courses/0")
            .send({name: "NodeJS1"})
            .set("Content-Type", "application/json");

        expect(response.status).toBe(Status.BAD_REQUEST);
        expect(response.body.message[0].path).toEqual([
            "id",
        ]);
    });
    it("returns 404 and the error message", async () => {
        const response = await request(app)
            .put("/courses/999")
            .send({name: "NodeJS1"})
            .set("Content-Type", "application/json");

        expect(response.status).toBe(Status.NOT_FOUND);
        expect(response.headers["content-type"]).toMatch(
            /json/,
        );
        expect(response.body.message).toEqual(
            "Course not found",
        );
    });
    it.each(invalidNames)(
        "returns 400 when the name is $label",
        async ({name}) => {
            const courseId = await getExistedId();
            const response = await request(app)
                .put(`/courses/${courseId}`)
                .send({name});

            expect(response.status).toBe(
                Status.BAD_REQUEST,
            );
            expect(response.body.message[0].path).toEqual([
                "name",
            ]);
        },
    );
    it("trims the name before saving", async () => {
        const courseId = await getExistedId();
        const response = await request(app)
            .put(`/courses/${courseId}`)
            .send({name: "  NodeJS1  "});

        expect(response.status).toBe(Status.OK);
        expect(response.body.name).toEqual("NodeJS1");
    });
});
describe("Check deleteCourse request", () => {
    it("returns 204 and removes the course", async () => {
        const createdCourse = await request(app)
            .post("/courses")
            .send({name: "NodeJS1"})
            .set("Content-Type", "application/json");
        const courseId = createdCourse.body.id;

        const response = await request(app).delete(
            `/courses/${courseId}`,
        );

        expect(response.status).toBe(Status.NO_CONTENT);
        expect(response.body).toEqual({});
    });
    it("returns 400 and the error message when the id is invalid", async () => {
        const response =
            await request(app).delete("/courses/0");

        expect(response.status).toBe(Status.BAD_REQUEST);
        expect(response.body.message[0].path).toEqual([
            "id",
        ]);
    });
    it("returns 404 and the error message", async () => {
        const response =
            await request(app).delete("/courses/999");

        expect(response.status).toBe(Status.NOT_FOUND);
        expect(response.headers["content-type"]).toMatch(
            /json/,
        );
        expect(response.body.message).toEqual(
            "Course not found",
        );
    });
});
