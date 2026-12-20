param([switch]$Speak)
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [Text.UTF8Encoding]::new($false)
Add-Type -AssemblyName System.Speech
if ($Speak) {
    $speaker = [System.Speech.Synthesis.SpeechSynthesizer]::new()
    try { $speaker.Speak([Console]::ReadLine()) } finally { $speaker.Dispose() }
    exit
}
$culture = [Globalization.CultureInfo]::GetCultureInfo('en-US')
$installed = [System.Speech.Recognition.SpeechRecognitionEngine]::InstalledRecognizers()
$match = $installed | Where-Object { $_.Culture.Name -eq 'en-US' } | Select-Object -First 1
if (-not $match -and $installed.Count -gt 0) { $match = $installed[0] }
$engine = if ($match) { [System.Speech.Recognition.SpeechRecognitionEngine]::new($match) } else { [System.Speech.Recognition.SpeechRecognitionEngine]::new($culture) }
try {
    $engine.LoadGrammar([System.Speech.Recognition.DictationGrammar]::new())
    $engine.SetInputToDefaultAudioDevice()
    [Console]::WriteLine('READY')
    while ($true) {
        $r = $engine.Recognize([TimeSpan]::FromSeconds(4))
        if ($null -ne $r -and $r.Confidence -ge 0.35) {
            [Console]::WriteLine('TEXT ' + $r.Text)
        }
    }
} finally { $engine.Dispose() }
