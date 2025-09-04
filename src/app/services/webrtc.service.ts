import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class WebrtcService {
  private pc?: RTCPeerConnection;
  private localStream?: MediaStream;

  async startScreenShare(videoEl: HTMLVideoElement) {
    this.pc = new RTCPeerConnection();

    // getDisplayMedia always returns MediaStream (never undefined if successful)
    this.localStream = await navigator.mediaDevices.getDisplayMedia({
      video: true,
      audio: false
    });

    // Add all tracks to peer connection
    this.localStream.getTracks().forEach(track => {
      this.pc?.addTrack(track, this.localStream!);
    });

    // Fix: TS strict mode requires "null" fallback
    videoEl.srcObject = this.localStream ?? null;

    this.pc.oniceconnectionstatechange = () =>
      console.log('ICE', this.pc?.iceConnectionState);
  }

  stop() {
    this.localStream?.getTracks().forEach(t => t.stop());
    this.pc?.close();
    this.localStream = undefined;
    this.pc = undefined;
  }

  async createOffer() {
    if (!this.pc) throw new Error('Peer not started');
    const offer = await this.pc.createOffer();
    await this.pc.setLocalDescription(offer);
    return offer;
  }

  async createAnswer() {
    if (!this.pc) throw new Error('Peer not started');
    const answer = await this.pc.createAnswer();
    await this.pc.setLocalDescription(answer);
    return answer;
  }

  async setRemoteDescription(desc: RTCSessionDescriptionInit) {
    if (!this.pc) {
      this.pc = new RTCPeerConnection();
    }
    await this.pc.setRemoteDescription(desc);
  }
}
