import { ApiClient, fetchJSON, Payload } from "./apiClient";

let mockedFetch: jest.SpyInstance;

global.fetch = jest.fn();

beforeEach(() => {
  mockedFetch = jest.spyOn(global, "fetch");
});

afterEach(() => {
  jest.resetAllMocks();
});
const requestMock = jest.fn();

const responseMock = jest.fn();

const mockApiClient = new ApiClient("https://jsonplaceholder.typicode.com");

mockApiClient.setRequestInterceptor(
  async <T>(path: string, payload?: Payload) => {
    requestMock(path);
    const resp = await fetchJSON<T>(path, payload);
    return mockApiClient.next(resp);
  },
);

mockApiClient.setResponseInterceptor(<T>(response: T) => {
  responseMock(response);
  return response;
});

describe("Testing is fetch", () => {
  test("Testing fake fetch response", () => {
    mockedFetch.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        key: "some value",
      }),
    });
    expect(mockApiClient.get("/posts/1")).resolves.toEqual({
      key: "some value",
    });
  });
  test("Testing if request interceptor is working", () => {
    mockedFetch.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        key: "some value",
      }),
    });
    mockApiClient.get("/posts/1");
    expect(requestMock.mock.calls).toHaveLength(1);
    expect(requestMock.mock.calls[0][0]).toBe(
      "https://jsonplaceholder.typicode.com/posts/1",
    );
  });
  test("Testing if response interceptor is working", async () => {
    mockedFetch.mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        key: "some value",
      }),
    });
    const data = await mockApiClient.get("/posts/1");
    expect(responseMock.mock.calls).toHaveLength(1);
    expect(responseMock.mock.calls[0][0]).toEqual({ key: "some value" });
  });
});
