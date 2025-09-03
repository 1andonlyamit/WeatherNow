import { type User, type InsertUser, type WeatherSearch, type InsertWeatherSearch } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Weather search history methods
  getRecentSearches(limit?: number): Promise<WeatherSearch[]>;
  addWeatherSearch(search: InsertWeatherSearch): Promise<WeatherSearch>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private weatherSearches: Map<string, WeatherSearch>;

  constructor() {
    this.users = new Map();
    this.weatherSearches = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getRecentSearches(limit: number = 10): Promise<WeatherSearch[]> {
    const searches = Array.from(this.weatherSearches.values())
      .sort((a, b) => {
        const dateA = a.searched_at ? new Date(a.searched_at).getTime() : 0;
        const dateB = b.searched_at ? new Date(b.searched_at).getTime() : 0;
        return dateB - dateA;
      })
      .slice(0, limit);
    
    return searches;
  }

  async addWeatherSearch(insertSearch: InsertWeatherSearch): Promise<WeatherSearch> {
    const id = randomUUID();
    const search: WeatherSearch = {
      ...insertSearch,
      id,
      searched_at: new Date(),
    };
    this.weatherSearches.set(id, search);
    return search;
  }
}

export const storage = new MemStorage();
