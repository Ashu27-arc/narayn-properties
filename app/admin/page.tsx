import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  Users,
  MessageSquare,
  TrendingUp,
  Plus,
  ArrowUpRight,
  MoreHorizontal,
} from "lucide-react";
import { properties } from "@/lib/properties";
export default function Admin() {
  return (
    <section className="admin-page">
      <aside className="admin-sidebar">
        <Link href="/" className="admin-brand-logo">
          <Image
            src="/narayan-properties-logo.webp"
            alt="Narayan Properties"
            width={760}
            height={678}
          />
        </Link>
        <p>WORKSPACE</p>
        <a className="selected" href="#overview">
          Overview
        </a>
        <a href="#properties">Properties</a>
        <a href="#enquiries">Enquiries</a>
        <a href="#agents">Agents</a>
        <div className="admin-side-bottom">
          Demo dashboard
          <br />
          <span>Connect your own auth to go live.</span>
        </div>
      </aside>
      <div className="admin-main">
        <div className="admin-top">
          <div>
            <span>MONDAY, 23 DECEMBER 2026</span>
            <h1>Good morning, Admin.</h1>
          </div>
          <Link href="/" className="button button-outline">
            View website <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="admin-stats">
          <div>
            <span>
              <Building2 /> Total properties
            </span>
            <strong>24</strong>
            <small>Across all categories</small>
          </div>
          <div>
            <span>
              <MessageSquare /> New enquiries
            </span>
            <strong>18</strong>
            <small>Needs your attention</small>
          </div>
          <div>
            <span>
              <Users /> Active agents
            </span>
            <strong>08</strong>
            <small>Property specialists</small>
          </div>
          <div>
            <span>
              <TrendingUp /> Conversion rate
            </span>
            <strong>12.8%</strong>
            <small>This month</small>
          </div>
        </div>
        <div className="admin-table-wrap">
          <div className="admin-table-head">
            <div>
              <h2>Recent properties</h2>
              <p>Manage your latest property listings</p>
            </div>
            <button className="button button-dark">
              <Plus size={16} /> Add property
            </button>
          </div>
          <table>
            <thead>
              <tr>
                <th>PROPERTY</th>
                <th>LOCATION</th>
                <th>PRICE</th>
                <th>STATUS</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {properties.slice(0, 5).map((p) => (
                <tr key={p.slug}>
                  <td>
                    <strong>{p.title}</strong>
                    <small>{p.type}</small>
                  </td>
                  <td>{p.location}</td>
                  <td>{p.price}</td>
                  <td>
                    <span className="table-status">{p.status}</span>
                  </td>
                  <td>
                    <button className="table-more" aria-label="More actions">
                      <MoreHorizontal />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="admin-note">
          This is a frontend dashboard preview. Authentication, database
          operations and CRUD APIs need to be connected before production use.
        </p>
      </div>
    </section>
  );
}
