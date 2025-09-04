import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, timer } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class ApiService {
  base = 'http://localhost:8000/api';
  constructor(private http: HttpClient){}
  private headers(){ const token = localStorage.getItem('token')||''; return { headers: new HttpHeaders({ Authorization: `Bearer ${token}` })}; }
  login(email:string, password:string): Observable<any> { return this.http.post(this.base + '/login', {email, password}); }
  searchEmployees(q:string){ return this.http.get(this.base + '/employees?query=' + encodeURIComponent(q), this.headers()); }
  createSession(viewerId:number){ return this.http.post(this.base + '/sessions', { viewer_id: viewerId }, this.headers()); }
  onInvite(cb:(from:string)=>void){
    // polling demo for invites
    timer(0,3000).subscribe(async ()=>{
      try {
        const res:any = await this.http.get(this.base + '/invites', this.headers()).toPromise();
        if(res?.from) cb(res.from);
      } catch {}
    });
  }
  postOffer(offer:any){ return this.http.post(this.base + '/webrtc/offer', offer, this.headers()); }
  getOffer(){ return this.http.get(this.base + '/webrtc/offer', this.headers()); }
  postAnswer(answer:any){ return this.http.post(this.base + '/webrtc/answer', answer, this.headers()); }
}

