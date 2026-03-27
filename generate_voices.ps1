Add-Type -AssemblyName System.Speech
$synth = New-Object System.Speech.Synthesis.SpeechSynthesizer

$voices = @(
    @{ Name="Adam"; Gender=[System.Speech.Synthesis.VoiceGender]::Male; Text="Hi, I am Adam, a male voice." },
    @{ Name="Rachel"; Gender=[System.Speech.Synthesis.VoiceGender]::Female; Text="Hello, my name is Rachel. I have a female voice." },
    @{ Name="Antoni"; Gender=[System.Speech.Synthesis.VoiceGender]::Male; Text="G'day, I'm Antoni, a male voice." },
    @{ Name="Elli"; Gender=[System.Speech.Synthesis.VoiceGender]::Female; Text="Hi, I am Elli, a female voice." },
    @{ Name="Josh"; Gender=[System.Speech.Synthesis.VoiceGender]::Male; Text="Hey, I'm Josh. I'm a male voice." },
    @{ Name="Arnold"; Gender=[System.Speech.Synthesis.VoiceGender]::Male; Text="Hello, I am Arnold, a male voice." },
    @{ Name="Bella"; Gender=[System.Speech.Synthesis.VoiceGender]::Female; Text="Hello, I am Bella, a female voice." },
    @{ Name="Domi"; Gender=[System.Speech.Synthesis.VoiceGender]::Female; Text="Hi, my name is Domi, a female voice." },
    @{ Name="Sam"; Gender=[System.Speech.Synthesis.VoiceGender]::Male; Text="Hello there, I am Sam, a male voice." }
)

$dir = "d:\NodeJs\Projects\shortvidify\public\voices"
if (!(Test-Path $dir)) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }

foreach ($voice in $voices) {
    try {
        $synth.SelectVoiceByHints($voice.Gender)
    } catch {
        # Fallback if specific gender selection fails
    }
    $outFile = Join-Path $dir "$($voice.Name.ToLower()).wav"
    $synth.SetOutputToWaveFile($outFile)
    $synth.Speak($voice.Text)
    $synth.SetOutputToNull()
    Write-Host "Generated $($voice.Name)"
}
$synth.Dispose()
Write-Host "Voices generated successfully."
