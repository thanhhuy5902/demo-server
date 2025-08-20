import { Injectable } from '@nestjs/common';
import {createClient} from '@supabase/supabase-js';

@Injectable()
export class SupabaseService {

  supabase =  createClient(
    'https://ghnmkbzndpwwvrkvfwub.supabase.co',
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imdobm1rYnpuZHB3d3Zya3Zmd3ViIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU0ODQwMjEsImV4cCI6MjA3MTA2MDAyMX0.RTJe1KFC1Az2U7181I9nePSNJOsc4q2ejQTzMZJH9Ko'
  )

  getSupabase(){
    return this.supabase;
  }
}
