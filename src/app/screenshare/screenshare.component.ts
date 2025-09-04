import { Component, ViewChild, ElementRef } from '@angular/core';
import { ApiService } from '../services/api.service';
import { WebrtcService } from '../services/webrtc.service';

@Component({
  selector: 'app-screenshare',
  templateUrl: './screenshare.component.html',
  styleUrls: ['./screenshare.component.css']
})
export class ScreenShareComponent {
  query = '';
  employees: any[] = [];
  pendingInviteFrom: string|undefined;
  @ViewChild('video') videoRef!: ElementRef<HTMLVideoElement>;

  constructor(private api: ApiService, private rtc: WebrtcService) {
    this.api.onInvite((from:string) => {
      this.pendingInviteFrom = from;
    });
  }

  async search(){
    try {
      const res:any = await this.api.searchEmployees(this.query).toPromise();
      this.employees = res.data || [];
    } catch (e) {
      console.error(e);
      alert('Search failed. Check network or VPN.');
    }
  }

  async invite(id:number){
    await this.api.createSession(id).toPromise();
    alert('Invite sent');
  }

  async startShare(){
    try {
      await this.rtc.startScreenShare(this.videoRef.nativeElement);
      const offer = await this.rtc.createOffer();
      await this.api.postOffer(offer).toPromise();
    } catch(e){
      console.error(e);
      alert('Unable to start screen share. Check permissions and network.');
    }
  }

  stopShare(){ this.rtc.stop(); }

  async acceptInvite(){
    this.pendingInviteFrom = undefined;
    try {
      const offer:any = await this.api.getOffer().toPromise();
      await this.rtc.setRemoteDescription(offer);
      const answer = await this.rtc.createAnswer();
      await this.api.postAnswer(answer).toPromise();
    } catch(e){
      console.error(e);
    }
  }

  declineInvite(){ this.pendingInviteFrom = undefined; }
}

